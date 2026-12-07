using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using server.Data;
using server.Models;

namespace server.Controllers;

[Route("api/[controller]")]
[ApiController]
[Authorize]
public class VocabulariesController : ControllerBase
{
    private readonly AppDbContext _context;

    public VocabulariesController(AppDbContext context)
    {
        _context = context;
    }

    // GET: api/Vocabularies?level=beginner&topic=education&language=en&search=cur
    //  - language: mã language (EN, không phân biệt hoa thường)
    //  - level   : mã Level (beginner, intermediate, advanced, expert, "6.0", ...)
    //  - topic   : category (education, technology, ...) hoặc id của Topic
    //  - search  : tìm trong Word / Reading / Meaning
    // Trả về DTO phẳng (tránh cycle khi serialize navigation Property Language <-> Vocabularies)
    [HttpGet]
    public async Task<ActionResult<IEnumerable<object>>> GetVocabularies(
        [FromQuery] string? level,
        [FromQuery] string? topic,
        [FromQuery] string? language,
        [FromQuery] string? search)
    {
        var query = _context.Vocabularies
            .Include(v => v.VocabularyImages)
            .Include(v => v.Level)
            .Include(v => v.Language)
            .Where(v => v.Language == null || v.Language.Code == "EN")
            .AsQueryable();

        if (!string.IsNullOrWhiteSpace(language))
        {
            var lang = language.Trim();
            query = query.Where(v =>
                v.Language!.Code.ToLower() == lang.ToLower() ||
                v.Language!.Name.ToLower() == lang.ToLower());
        }

        if (!string.IsNullOrWhiteSpace(level))
        {
            var lvl = level.Trim().ToLower();
            query = query.Where(v => v.Level!.Code!.ToLower() == lvl);
        }

        if (!string.IsNullOrWhiteSpace(topic))
        {
            var tpc = topic.Trim().ToLower();
            // topic là số nguyên -> filter theo Topics.Id (kết nối qua Category), ngược lại filter theo tên
            if (int.TryParse(tpc, out var topicId))
            {
                var topicTitle = await _context.Topics
                    .Where(t => t.Id == topicId)
                    .Select(t => t.Title!.ToLower())
                    .FirstOrDefaultAsync();
                if (!string.IsNullOrEmpty(topicTitle))
                {
                    query = query.Where(v => v.Category!.ToLower() == topicTitle);
                }
                else
                {
                    query = query.Where(v => false); // topic id không tồn tại
                }
            }
            else
            {
                query = query.Where(v => v.Category != null && v.Category.ToLower().Contains(tpc));
            }
        }

        if (!string.IsNullOrWhiteSpace(search))
        {
            var q = search.Trim().ToLower();
            query = query.Where(v =>
                (v.Word != null && v.Word.ToLower().Contains(q)) ||
                (v.Reading != null && v.Reading.Contains(search.Trim())) ||
                (v.Meaning != null && v.Meaning.ToLower().Contains(q)) ||
                (v.Example != null && v.Example.ToLower().Contains(q)));
        }

        return await query
            .OrderBy(v => v.LevelId)
            .ThenBy(v => v.Id)
            .Select(v => new
            {
                id = v.Id,
                languageId = v.LanguageId,
                level = v.Level != null ? v.Level.Code : null,
                word = v.Word,
                pronunciation = v.Pronunciation,
                reading = v.Reading,
                meaning = v.Meaning,
                example = v.Example,
                category = v.Category,
                images = v.VocabularyImages.Select(i => i.ImageUrl).ToList()
            })
            .ToListAsync();
    }

    // GET: api/Vocabularies/topics?language=en
    // Liệt kê các category (chủ đề) hiện có và số từ vựng mỗi chủ đề, để UI dựng bộ lọc
    [HttpGet("topics")]
    public async Task<ActionResult<object>> GetTopics([FromQuery] string? language)
    {
        var query = _context.Vocabularies
            .Where(v => v.Language == null || v.Language.Code == "EN")
            .AsQueryable();

        if (!string.IsNullOrWhiteSpace(language))
        {
            var lang = language.Trim().ToLower();
            query = query.Where(v => v.Language!.Code.ToLower() == lang);
        }

        var topics = await query
            .Where(v => v.Category != null)
            .GroupBy(v => v.Category!)
            .Select(g => new { topic = g.Key, count = g.Count() })
            .OrderBy(t => t.topic)
            .ToListAsync();

        return Ok(topics);
    }

    // GET: api/Vocabularies/5
    [HttpGet("{id}")]
    public async Task<ActionResult<Vocabulary>> GetVocabulary(int id)
    {
        var vocabulary = await _context.Vocabularies.FindAsync(id);

        if (vocabulary == null)
        {
            return NotFound();
        }

        return vocabulary;
    }

    // POST: api/Vocabularies
    [HttpPost]
    public async Task<ActionResult<Vocabulary>> PostVocabulary(Vocabulary vocabulary)
    {
        _context.Vocabularies.Add(vocabulary);
        await _context.SaveChangesAsync();

        return CreatedAtAction("GetVocabulary", new { id = vocabulary.Id }, vocabulary);
    }

    // DELETE: api/Vocabularies/5
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteVocabulary(int id)
    {
        var vocabulary = await _context.Vocabularies.FindAsync(id);
        if (vocabulary == null)
        {
            return NotFound();
        }

        _context.Vocabularies.Remove(vocabulary);
        await _context.SaveChangesAsync();

        return NoContent();
    }
}
