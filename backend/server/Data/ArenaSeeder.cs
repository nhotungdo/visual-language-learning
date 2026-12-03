using System.Text.Json;
using Microsoft.EntityFrameworkCore;
using server.Models;

namespace server.Data;

public static class ArenaSeeder
{
    public static async Task SeedAsync(AppDbContext db, string contentRoot)
    {
        var path = Path.Combine(contentRoot, "Data", "arena-topics.json");
        var topics = JsonSerializer.Deserialize<List<SeedTopic>>(await File.ReadAllTextAsync(path), new JsonSerializerOptions(JsonSerializerDefaults.Web))!;
        var existing = await db.ArenaDecks.Where(d => d.UserId == null).Select(d => d.Id).ToListAsync();
        foreach (var topic in topics.Where(t => !existing.Contains(t.Id)))
            db.ArenaDecks.Add(new ArenaDeck { Id = topic.Id, Title = topic.Title, Subtitle = topic.Subtitle, Level = topic.Level, WordsJson = JsonSerializer.Serialize(topic.Words, new JsonSerializerOptions(JsonSerializerDefaults.Web)) });
        await db.SaveChangesAsync();
    }

    private sealed class SeedTopic
    {
        public string Id { get; set; } = "";
        public string Title { get; set; } = "";
        public string Subtitle { get; set; } = "";
        public string Level { get; set; } = "";
        public List<ArenaWord> Words { get; set; } = [];
    }
}
