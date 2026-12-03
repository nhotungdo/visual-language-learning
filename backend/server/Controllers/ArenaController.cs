using System.Security.Claims;
using System.ComponentModel.DataAnnotations;
using System.Text.Json;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Filters;
using Microsoft.EntityFrameworkCore;
using Npgsql;
using server.Data;
using server.Models;

namespace server.Controllers;

// Turn database outages into a predictable JSON response for the offline-capable game.
public class ArenaDatabaseExceptionFilter(ILogger<ArenaDatabaseExceptionFilter> logger) : IExceptionFilter
{
    public void OnException(ExceptionContext context)
    {
        if (context.Exception is not (NpgsqlException or DbUpdateException)) return;
        logger.LogError(context.Exception, "Arena database request failed");
        context.Result = new ObjectResult(new { message = "Chưa thể kết nối dữ liệu đấu trường. Vui lòng thử lại sau." }) { StatusCode = 503 };
        context.ExceptionHandled = true;
    }
}

[ApiController, Route("api/arena"), TypeFilter(typeof(ArenaDatabaseExceptionFilter))]
public class ArenaController(AppDbContext db) : ControllerBase
{
    private static readonly JsonSerializerOptions Json = new(JsonSerializerDefaults.Web);
    private static readonly HashSet<string> CharacterIds = ["shadow-knight", "wolf-swordsman", "phoenix", "frost", "thunder", "assassin", "archer", "reaper", "guardian", "dragon", "oracle", "monk"];
    private Guid? CurrentUserId => Guid.TryParse(User.FindFirstValue(ClaimTypes.NameIdentifier) ?? User.FindFirstValue("sub"), out var id) ? id : null;
    private static List<ArenaWord> ReadWords(string json) => JsonSerializer.Deserialize<List<ArenaWord>>(json, Json) ?? [];
    private static ArenaMatchRequest ReadMatch(string json) => JsonSerializer.Deserialize<ArenaMatchRequest>(json, Json)!;
    private static object DeckDto(ArenaDeck deck) => new { deck.Id, deck.Title, deck.Subtitle, deck.Level, words = ReadWords(deck.WordsJson), isCustom = deck.UserId != null };
    private static object MatchDto(ArenaMatch match) => new { match.Id, match.CreatedAt, result = ReadMatch(match.PayloadJson) };

    [HttpGet("decks")]
    public async Task<IActionResult> Decks(CancellationToken ct)
    {
        // Prompt token refresh instead of silently returning only public decks for an expired session.
        if (Request.Headers.ContainsKey("Authorization") && User.Identity?.IsAuthenticated != true) return Unauthorized();
        var userId = CurrentUserId;
        var decks = await db.ArenaDecks.AsNoTracking().Where(d => d.UserId == null || (userId != null && d.UserId == userId)).OrderBy(d => d.CreatedAt).ThenBy(d => d.Id).ToListAsync(ct);
        return Ok(decks.Select(DeckDto));
    }

    [Authorize, HttpPost("decks")]
    public async Task<IActionResult> CreateDeck(ArenaDeckRequest request, CancellationToken ct)
    {
        if (CurrentUserId is not Guid userId) return Unauthorized();
        if (request.Words.Any(w => w == null)) return BadRequest(new { message = "Từ vựng không được để trống." });
        var words = request.Words.Select(w => new ArenaWord { En = w.En.Trim(), Vi = w.Vi.Trim(), Ipa = w.Ipa.Trim() }).ToList();
        if (string.IsNullOrWhiteSpace(request.Title) || words.Any(w => string.IsNullOrWhiteSpace(w.En) || string.IsNullOrWhiteSpace(w.Vi)) || words.Select(w => w.En).Distinct(StringComparer.OrdinalIgnoreCase).Count() != words.Count)
            return BadRequest(new { message = "Tên bộ từ và nghĩa không được để trống; các từ tiếng Anh phải khác nhau." });
        var deck = new ArenaDeck { UserId = userId, Title = request.Title.Trim(), Subtitle = "Bộ từ của bạn", WordsJson = JsonSerializer.Serialize(words, Json) };
        db.ArenaDecks.Add(deck); await db.SaveChangesAsync(ct);
        return Created($"/api/arena/decks/{deck.Id}", DeckDto(deck));
    }

    [Authorize, HttpDelete("decks/{id}")]
    public async Task<IActionResult> DeleteDeck(string id, CancellationToken ct)
    {
        if (CurrentUserId is not Guid userId) return Unauthorized();
        var deck = await db.ArenaDecks.SingleOrDefaultAsync(d => d.Id == id && d.UserId == userId, ct);
        if (deck == null) return NotFound(new { message = "Không tìm thấy bộ từ của bạn." });
        db.ArenaDecks.Remove(deck); await db.SaveChangesAsync(ct); return NoContent();
    }

    [Authorize, HttpGet("profile")]
    public async Task<IActionResult> Profile(CancellationToken ct)
    {
        if (CurrentUserId is not Guid userId) return Unauthorized();
        var profile = await db.ArenaProfiles.AsNoTracking().SingleOrDefaultAsync(p => p.UserId == userId, ct);
        return Ok(new { playerOne = profile?.PlayerOne ?? "shadow-knight", playerTwo = profile?.PlayerTwo ?? "wolf-swordsman", hasProfile = profile != null });
    }

    [Authorize, HttpPut("profile")]
    public async Task<IActionResult> UpdateProfile(ArenaProfileRequest request, CancellationToken ct)
    {
        if (CurrentUserId is not Guid userId) return Unauthorized();
        if (!CharacterIds.Contains(request.PlayerOne) || !CharacterIds.Contains(request.PlayerTwo)) return BadRequest(new { message = "Nhân vật không hợp lệ." });
        // Atomic upsert also handles concurrent tabs creating the first profile.
        await db.Database.ExecuteSqlInterpolatedAsync($"INSERT INTO \"ArenaProfiles\" (\"UserId\", \"PlayerOne\", \"PlayerTwo\") VALUES ({userId}, {request.PlayerOne}, {request.PlayerTwo}) ON CONFLICT (\"UserId\") DO UPDATE SET \"PlayerOne\" = EXCLUDED.\"PlayerOne\", \"PlayerTwo\" = EXCLUDED.\"PlayerTwo\"", ct);
        return Ok(request);
    }

    [Authorize, HttpPost("matches")]
    public async Task<IActionResult> SaveMatch(ArenaMatchRequest request, CancellationToken ct)
    {
        if (CurrentUserId is not Guid userId) return Unauthorized();
        if (request.Id == Guid.Empty || request.Characters.Any(c => !CharacterIds.Contains(c)) || request.Missed.Count > request.Rounds || request.Missed.Any(w => w == null || string.IsNullOrWhiteSpace(w.En) || string.IsNullOrWhiteSpace(w.Vi)) || request.Stats.Any(s => s == null || !double.IsFinite(s.ResponseTotal) || s.Correct > s.Attempts || s.Attempts > request.Rounds || s.MaxCombo > s.Correct || s.ResponseTotal > s.Correct * 10.5))
            return BadRequest(new { message = "Dữ liệu trận đấu không hợp lệ." });
        // A client-generated match ID makes retries safe without storing duplicate results.
        var json = JsonSerializer.Serialize(request, Json);
        var now = DateTime.UtcNow;
        var inserted = await db.Database.ExecuteSqlInterpolatedAsync($"INSERT INTO \"ArenaMatches\" (\"Id\", \"UserId\", \"PayloadJson\", \"CreatedAt\") VALUES ({request.Id}, {userId}, CAST({json} AS jsonb), {now}) ON CONFLICT (\"Id\") DO NOTHING", ct);
        var match = await db.ArenaMatches.AsNoTracking().SingleOrDefaultAsync(m => m.Id == request.Id && m.UserId == userId, ct);
        if (match == null) return Conflict(new { message = "Mã trận đấu đã được sử dụng." });
        return inserted > 0 ? StatusCode(201, MatchDto(match)) : Ok(MatchDto(match));
    }

    [Authorize, HttpGet("matches")]
    public async Task<IActionResult> Matches([FromQuery, Range(1, int.MaxValue)] int page = 1, [FromQuery, Range(1, 50)] int pageSize = 10, CancellationToken ct = default)
    {
        if (CurrentUserId is not Guid userId) return Unauthorized();
        var query = db.ArenaMatches.AsNoTracking().Where(m => m.UserId == userId);
        var total = await query.CountAsync(ct);
        var skip = Math.Min((long)(page - 1) * pageSize, int.MaxValue);
        var matches = await query.OrderByDescending(m => m.CreatedAt).ThenBy(m => m.Id).Skip((int)skip).Take(pageSize).ToListAsync(ct);
        return Ok(new { total, page, pageSize, items = matches.Select(MatchDto) });
    }

    [Authorize, HttpGet("review")]
    public async Task<IActionResult> Review(CancellationToken ct)
    {
        if (CurrentUserId is not Guid userId) return Unauthorized();
        // Bound the review notebook to the latest 200 matches; history remains paginated separately.
        var matches = await db.ArenaMatches.AsNoTracking().Where(m => m.UserId == userId).OrderByDescending(m => m.CreatedAt).Take(200).Select(m => m.PayloadJson).ToListAsync(ct);
        var words = matches.SelectMany(p => ReadMatch(p).Missed).GroupBy(w => w.En.Trim(), StringComparer.OrdinalIgnoreCase).Select(g => new { g.First().En, g.First().Vi, g.First().Ipa, count = g.Count() }).OrderByDescending(w => w.count).ThenBy(w => w.En).Take(200);
        return Ok(words);
    }
}
