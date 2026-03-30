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
        private readonly RecommendationService _recommendationService;

        public PredictionsController(AppDbContext context, ForecastingService forecastingService, RecommendationService recommendationService)
        {
            _context = context;
            _forecastingService = forecastingService;
            _recommendationService = recommendationService;
        }

        [HttpGet("forecast/{userId}")]
        public async Task<IActionResult> GetSevenDayForecast(string userId)
        {
            try
            {
                // 1. Fetch the last 30 days of summarized data for this user
                var history = await _context.Activities
                    .Where(a => a.UserId == userId)
                    .GroupBy(a => a.Timestamp.Date)
                    .Select(g => new DailyCarbonData 
                    { 
                        Date = g.Key,
                        CarbonValue = (float)g.Sum(x => x.CarbonProduced) 
                    })
                    .OrderBy(d => d.Date)
                    .ToListAsync();

                // Get the last 30 days (client-side after materialization)
                var last30Days = history.TakeLast(30).ToList();

                if (last30Days.Count < 7)
                {
                    return BadRequest("Not enough data to generate an AI forecast. Please track at least 7 days of activity.");
                }

                // 2. Call the ML.NET SSA Service
                var predictions = _forecastingService.PredictNextSevenDays(last30Days);

                // 3. Generate AI Recommendation based on forecast
                var historyValues = last30Days.Select(h => h.CarbonValue).ToList();
                var recommendation = _recommendationService.GetRecommendation(predictions.ForecastedCarbon ?? new float[0], historyValues);

                // 4. Return the results to the React Dashboard with recommendation
                return Ok(new {
                    userId,
                    generatedAt = DateTime.UtcNow,
                    forecast = new 
                    {
                        forecastedCarbon = predictions.ForecastedCarbon ?? new float[0],
                        confidenceLowerBound = predictions.ConfidenceLowerBound ?? new float[0],
                        confidenceUpperBound = predictions.ConfidenceUpperBound ?? new float[0]
                    },
                    recommendation = new
                    {
                        title = recommendation.Title,
                        message = recommendation.Message,
                        severity = recommendation.Severity.ToLower()
                    }
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { error = "Failed to generate forecast", details = ex.Message });
            }
        }
    }