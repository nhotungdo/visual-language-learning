using System.Net;
using System.Net.Http.Headers;
using System.Net.Http.Json;
using System.Text.Json;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.Extensions.Configuration;
using Npgsql;
using Xunit;

namespace Server.Tests;

// Run against an isolated PostgreSQL database, applying the real EF migrations and seed.
// Connection credentials come from the same configuration as the development server.
public sealed class ArenaFixture : IAsyncLifetime
{
    public WebApplicationFactory<Program> Factory { get; private set; } = null!;
    private string adminConnection = "";
    private readonly string database = $"lexicon_test_{Guid.NewGuid():N}";

    public async Task InitializeAsync()
    {
        var dir = new DirectoryInfo(AppContext.BaseDirectory);
        while (dir != null && !File.Exists(Path.Combine(dir.FullName, "server", "appsettings.json"))) dir = dir.Parent;
        if (dir == null) throw new InvalidOperationException("Cannot locate backend/server/appsettings.json");
        var serverPath = Path.Combine(dir.FullName, "server");
        var config = new ConfigurationBuilder().AddJsonFile(Path.Combine(serverPath, "appsettings.json")).AddEnvironmentVariables().Build();
        var cs = new NpgsqlConnectionStringBuilder(config.GetConnectionString("DefaultConnection")) { Database = "postgres" };
        adminConnection = cs.ConnectionString;
        await using (var connection = new NpgsqlConnection(adminConnection))
        {
            await connection.OpenAsync();
            await using var command = new NpgsqlCommand($"CREATE DATABASE \"{database}\"", connection);
            await command.ExecuteNonQueryAsync();
        }
        cs.Database = database;
        Factory = new WebApplicationFactory<Program>().WithWebHostBuilder(builder => builder
            .UseContentRoot(serverPath)
            .ConfigureAppConfiguration((_, c) => c.AddInMemoryCollection(new Dictionary<string, string?> { ["ConnectionStrings:DefaultConnection"] = cs.ConnectionString, ["Logging:LogLevel:Default"] = "Warning", ["Logging:LogLevel:Microsoft.EntityFrameworkCore.Database.Command"] = "Warning" })));
    }

    public async Task DisposeAsync()
    {
        if (Factory != null) await Factory.DisposeAsync();
        NpgsqlConnection.ClearAllPools();
        if (string.IsNullOrEmpty(adminConnection)) return;
        await using var connection = new NpgsqlConnection(adminConnection);
        await connection.OpenAsync();
        await using var command = new NpgsqlCommand($"DROP DATABASE IF EXISTS \"{database}\" WITH (FORCE)", connection);
        await command.ExecuteNonQueryAsync();
    }

    public async Task<HttpClient> AccountAsync()
    {
        var client = Factory.CreateClient();
        var result = await client.PostAsJsonAsync("/api/auth/register", new { fullName = "Arena integration test", email = $"arena-{Guid.NewGuid():N}@example.test", password = "test-password-123" });
        Assert.Equal(HttpStatusCode.OK, result.StatusCode);
        var auth = await result.Content.ReadFromJsonAsync<JsonElement>();
        client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", auth.GetProperty("token").GetString());
        return client;
    }
}

public sealed class ArenaIntegrationTests(ArenaFixture fixture) : IClassFixture<ArenaFixture>
{
    private static readonly object[] Words = [new { en = "courageous", vi = "Dũng cảm", ipa = "/kəˈreɪdʒəs/" }, new { en = "creative", vi = "Sáng tạo", ipa = "" }, new { en = "patient", vi = "Kiên nhẫn", ipa = "" }, new { en = "confident", vi = "Tự tin", ipa = "" }];

    [Fact]
    public async Task GuestCanLoad45WordsButCannotReadPrivateData()
    {
        using var client = fixture.Factory.CreateClient();
        var decks = await client.GetFromJsonAsync<JsonElement>("/api/arena/decks");
        Assert.Equal(3, decks.GetArrayLength());
        Assert.Equal(45, decks.EnumerateArray().Sum(d => d.GetProperty("words").GetArrayLength()));
        foreach (var path in new[] { "profile", "matches", "review" }) Assert.Equal(HttpStatusCode.Unauthorized, (await client.GetAsync($"/api/arena/{path}")).StatusCode);
        Assert.Equal(HttpStatusCode.Unauthorized, (await client.PostAsJsonAsync("/api/arena/decks", new { title = "Private", words = Words })).StatusCode);
        client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", "expired-or-invalid-token");
        Assert.Equal(HttpStatusCode.Unauthorized, (await client.GetAsync("/api/arena/decks")).StatusCode);
    }

    [Fact]
    public async Task DecksAreValidatedAndIsolatedBetweenAccounts()
    {
        using var first = await fixture.AccountAsync(); using var second = await fixture.AccountAsync();
        var invalid = await first.PostAsJsonAsync("/api/arena/decks", new { title = "Too short", words = Words.Take(3) });
        Assert.Equal(HttpStatusCode.BadRequest, invalid.StatusCode);
        var nullWord = await first.PostAsJsonAsync("/api/arena/decks", new { title = "Null word", words = new object?[] { null, Words[1], Words[2], Words[3] } });
        Assert.Equal(HttpStatusCode.BadRequest, nullWord.StatusCode);
        var created = await first.PostAsJsonAsync("/api/arena/decks", new { title = "Bộ từ kiểm tra", words = Words });
        Assert.Equal(HttpStatusCode.Created, created.StatusCode);
        var deck = await created.Content.ReadFromJsonAsync<JsonElement>();
        var id = deck.GetProperty("id").GetString();
        Assert.Equal(4, (await first.GetFromJsonAsync<JsonElement>("/api/arena/decks")).GetArrayLength());
        Assert.Equal(3, (await second.GetFromJsonAsync<JsonElement>("/api/arena/decks")).GetArrayLength());
        Assert.Equal(HttpStatusCode.NotFound, (await second.DeleteAsync($"/api/arena/decks/{id}")).StatusCode);
        Assert.Equal(HttpStatusCode.NoContent, (await first.DeleteAsync($"/api/arena/decks/{id}")).StatusCode);
        Assert.Equal(HttpStatusCode.NotFound, (await first.DeleteAsync("/api/arena/decks/daily")).StatusCode);
    }

    [Fact]
    public async Task ProfilesPersistOnlyValidCharactersForTheirOwner()
    {
        using var first = await fixture.AccountAsync(); using var second = await fixture.AccountAsync();
        Assert.Equal(HttpStatusCode.BadRequest, (await first.PutAsJsonAsync("/api/arena/profile", new { playerOne = "unknown", playerTwo = "monk" })).StatusCode);
        Assert.Equal(HttpStatusCode.OK, (await first.PutAsJsonAsync("/api/arena/profile", new { playerOne = "phoenix", playerTwo = "dragon" })).StatusCode);
        var profile = await first.GetFromJsonAsync<JsonElement>("/api/arena/profile");
        Assert.Equal("phoenix", profile.GetProperty("playerOne").GetString());
        Assert.True(profile.GetProperty("hasProfile").GetBoolean());
        var other = await second.GetFromJsonAsync<JsonElement>("/api/arena/profile");
        Assert.Equal("shadow-knight", other.GetProperty("playerOne").GetString());
        Assert.False(other.GetProperty("hasProfile").GetBoolean());
    }

    [Fact]
    public async Task MatchRetriesAreIdempotentHistoryIsPrivateAndReviewIsDeduplicated()
    {
        using var first = await fixture.AccountAsync(); using var second = await fixture.AccountAsync();
        var id = Guid.NewGuid();
        object Match(Guid key) => new { id = key, mode = "bot", difficulty = "medium", topic = "personality", characters = new[] { "phoenix", "monk" }, winner = 0, rounds = 8, stats = new[] { new { correct = 6, attempts = 7, maxCombo = 3, responseTotal = 12.5, damage = 1000 }, new { correct = 1, attempts = 1, maxCombo = 1, responseTotal = 4.0, damage = 320 } }, missed = Words.Take(1) };
        var retries = await Task.WhenAll(first.PostAsJsonAsync("/api/arena/matches", Match(id)), first.PostAsJsonAsync("/api/arena/matches", Match(id)));
        Assert.Single(retries, r => r.StatusCode == HttpStatusCode.Created);
        Assert.Single(retries, r => r.StatusCode == HttpStatusCode.OK);
        Assert.Equal(HttpStatusCode.Created, (await first.PostAsJsonAsync("/api/arena/matches", Match(Guid.NewGuid()))).StatusCode);
        Assert.Equal(HttpStatusCode.Conflict, (await second.PostAsJsonAsync("/api/arena/matches", Match(id))).StatusCode);
        var history = await first.GetFromJsonAsync<JsonElement>("/api/arena/matches?page=2&pageSize=1");
        Assert.Equal(2, history.GetProperty("total").GetInt32()); Assert.Equal(1, history.GetProperty("items").GetArrayLength());
        Assert.Equal(0, (await second.GetFromJsonAsync<JsonElement>("/api/arena/matches")).GetProperty("total").GetInt32());
        var review = await first.GetFromJsonAsync<JsonElement>("/api/arena/review");
        Assert.Equal(1, review.GetArrayLength()); Assert.Equal(2, review[0].GetProperty("count").GetInt32());
        Assert.Equal(HttpStatusCode.BadRequest, (await first.GetAsync("/api/arena/matches?page=0")).StatusCode);
        Assert.Equal(HttpStatusCode.BadRequest, (await first.PostAsJsonAsync("/api/arena/matches", Match(Guid.Empty))).StatusCode);
    }
}
