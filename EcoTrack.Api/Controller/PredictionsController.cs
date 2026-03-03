using Microsoft.AspNetCore.Mvc;
using EcoTrack.Api.Data;
using EcoTrack.Api.Models;
using EcoTrack.Api.Services;
using Microsoft.EntityFrameworkCore;

[Route("api/[controller]")]
[ApiController]
public class PredictionsController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly ForecastingService _forecastingService;

        public PredictionsController(AppDbContext context, ForecastingService forecastingService)
        {
            _context = context;
            _forecastingService = forecastingService;
        }

        [HttpGet("forecast/{userId}")]
        public async Task<IActionResult> GetSevenDayForecast(string userId)
        {
            // 1. Fetch the last 30 days of summarized data for this user
            var history = await _context.Activities
                .Where(a => a.UserId == userId)
                .GroupBy(a => a.Timestamp.Date)
                .OrderBy(g => g.Key)
                .Select(g => new DailyCarbonData 
                { 
                    Date = g.Key,
                    CarbonValue = (float)g.Sum(x => x.CarbonProduced) 
                })
                .TakeLast(30) // Use the most recent 30 days for training
                .ToListAsync();

            if (history.Count < 7)
            {
                return BadRequest("Not enough data to generate an AI forecast. Please track at least 7 days of activity.");
            }

            // 2. Call the ML.NET SSA Service
            var predictions = _forecastingService.PredictNextSevenDays(history);

            // 3. Return the results to the React Dashboard
            return Ok(new {
                userId,
                generatedAt = DateTime.UtcNow,
                forecast = predictions
            });
        }
    }