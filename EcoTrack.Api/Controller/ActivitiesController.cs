using Microsoft.AspNetCore.Mvc;
using EcoTrack.Api.Data;
using EcoTrack.Api.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authorization;

[Route("api/[controller]")]
[ApiController]
public class ActivitiesController : ControllerBase
{
    private readonly AppDbContext _context;

    public ActivitiesController(AppDbContext context)
    {
        _context = context;
    }

    // POST: api/activities
    [HttpPost]
    public async Task<IActionResult> PostActivity(Activity activity)
    {
        _context.Activities.Add(activity);
        await _context.SaveChangesAsync();
        return Ok(new { message = "Activity synced successfully!" });
    }

    // POST: api/activities/bulk (Step C: Silent Sync from extension)
    [HttpPost("bulk")]
    [Authorize]  // Requires valid JWT token from extension
    public async Task<IActionResult> PostBulkActivities([FromBody] BulkActivityRequest request)
    {
        if (request?.Activities == null || request.Activities.Count == 0)
        {
            return BadRequest(new { message = "No activities provided" });
        }

        try
        {
            // Add all activities to the database
            _context.Activities.AddRange(request.Activities);
            await _context.SaveChangesAsync();

            return Ok(new 
            { 
                message = $"Successfully synced {request.Activities.Count} activities",
                count = request.Activities.Count,
                timestamp = DateTime.UtcNow
            });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Error saving activities", error = ex.Message });
        }
    }

    // GET: api/activities/user/123
    [HttpGet("user/{userId}")]
    public async Task<ActionResult<IEnumerable<Activity>>> GetUserActivities(string userId)
    {
        return await _context.Activities
            .Where(a => a.UserId == userId)
            .OrderByDescending(a => a.Timestamp)
            .ToListAsync();
    }

    // DELETE: api/activities/5
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteActivity(int id)
    {
        var activity = await _context.Activities.FindAsync(id);
        if (activity == null)
            return NotFound();

        _context.Activities.Remove(activity);
        await _context.SaveChangesAsync();
        return Ok(new { message = "Activity deleted successfully!" });
    }
}

// DTO for bulk activity submission
public class BulkActivityRequest
{
    public List<Activity> Activities { get; set; } = new();
}