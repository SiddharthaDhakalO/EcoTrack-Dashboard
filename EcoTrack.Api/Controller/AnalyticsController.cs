using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using EcoTrack.Api.Data;
using EcoTrack.Api.Models;

[Route("api/[controller]")]
[ApiController]
public class AnalyticsController : ControllerBase
{
    private readonly AppDbContext _context;

    public AnalyticsController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet("summary/{userId}/{range}")]
    public async Task<IActionResult> GetSummary(string userId, string range)
    {
        var query = _context.Activities.Where(a => a.UserId == userId);

        // Filter data based on range
        DateTime startDate = range.ToLower() switch
        {
            "weekly" => DateTime.UtcNow.AddDays(-7),
            "monthly" => DateTime.UtcNow.AddDays(-30),
            "yearly" => DateTime.UtcNow.AddYears(-1),
            _ => DateTime.UtcNow.AddDays(-1) // Default Daily
        };

        var filteredData = await query.Where(a => a.Timestamp >= startDate).ToListAsync();

        // Grouping logic for the Prediction Model
        var summary = filteredData
            .GroupBy(a => a.Timestamp.Date) // Groups by the calendar day
            .Select(g => new DateSummaryDto
            {
                Label = g.Key,
                TotalCarbon = Math.Round(g.Sum(x => x.CarbonProduced), 4),
                TotalDuration = Math.Round(g.Sum(x => x.Duration), 2),
                ActivityCount = g.Count()
            })
            .OrderBy(x => x.Label)
            .ToList();

        return Ok(summary);
    }
}