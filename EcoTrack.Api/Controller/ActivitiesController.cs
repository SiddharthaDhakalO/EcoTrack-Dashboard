using Microsoft.AspNetCore.Mvc;
using EcoTrack.Api.Data;
using EcoTrack.Api.Models;
using Microsoft.EntityFrameworkCore;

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