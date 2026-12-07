using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using server.Data;
using server.Models;

namespace server.Controllers;

[Route("api/[controller]")]
[ApiController]
public class ReferenceController : ControllerBase
{
    private readonly AppDbContext _context;

    public ReferenceController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet("languages")]
    public async Task<ActionResult<IEnumerable<Language>>> GetLanguages()
    {
        return await _context.Languages
            .Where(l => l.Code == "EN")
            .ToListAsync();
    }

    // GET: api/reference/exams
    // Trả DTO phẳng: tránh cycle khi serialize (Level.Exam <-> Exam.Levels gây 500)
    [HttpGet("exams")]
    public async Task<ActionResult<IEnumerable<object>>> GetExams()
    {
        return await _context.Exams
            .Include(e => e.Levels)
            .Where(e => e.Code == "IELTS")
            .OrderBy(e => e.Id)
            .Select(e => new
            {
                id = e.Id,
                code = e.Code,
                name = e.Name,
                levels = e.Levels.OrderBy(l => l.Id).Select(l => new
                {
                    id = l.Id,
                    code = l.Code,
                    description = l.Description
                }).ToList()
            })
            .ToListAsync();
    }
}
