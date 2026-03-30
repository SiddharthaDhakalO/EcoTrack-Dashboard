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
    private readonly RecommendationService _recommendationService; // Add this

    public PredictionsController(
        AppDbContext context, 
        ForecastingService forecastingService,
        RecommendationService recommendationService) // Inject it here
    {
        _context = context;
        _forecastingService = forecastingService;
        _recommendationService = recommendationService;
    }

    [HttpGet("forecast/{userId}")]
    public async Task<IActionResult> GetSevenDayForecast(string userId)
    {
        var history = await _context.Activities
            .Where(a => a.UserId == userId)
            .GroupBy(a => a.Timestamp.Date)
            .OrderBy(g => g.Key)
            .Select(g => new DailyCarbonData 
            { 
                Date = g.Key,
                CarbonValue = (float)g.Sum(x => x.CarbonProduced) 
            })
            .TakeLast(30)
            .ToListAsync();

        if (history.Count < 7)
        {
            return BadRequest("Not enough data. Please track at least 7 days of activity.");
        }

        // 1. Generate the SSA Forecast
        var predictions = _forecastingService.PredictNextSevenDays(history);

        // 2. Extract history as a simple list of floats for the recommendation engine
        var historyValues = history.Select(h => h.CarbonValue).ToList();

        // 3. Generate the Smart Recommendation
        var recommendation = _recommendationService.GetRecommendation(
            predictions.ForecastedCarbon, 
            historyValues
        );

        // 4. Return everything to React
        return Ok(new {
            userId,
            generatedAt = DateTime.UtcNow,
            forecast = predictions,
            recommendation = recommendation // This matches your React ForecastResponse interface
        });
    }
}