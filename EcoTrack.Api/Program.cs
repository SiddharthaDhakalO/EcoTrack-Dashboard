using System;
using System.Collections.Generic;
using System.Linq;

namespace EcoTrack.Api.Services
{
    public class Recommendation
    {
        public string Title { get; set; } = string.Empty;
        public string Message { get; set; } = string.Empty;
        public string Severity { get; set; } = "success"; // "success", "warning", or "critical"
    }

    public class RecommendationService
    {
        public Recommendation GetRecommendation(float[] forecast, List<float> history)
        {
            if (forecast == null || forecast.Length == 0 || history == null || history.Count == 0)
            {
                return new Recommendation
                {
                    Title = "Data Analysis Pending",
                    Message = "Keep logging your digital activities to unlock personalized AI insights.",
                    Severity = "success"
                };
            }

            float avgHistory = history.Average();
            float avgForecast = forecast.Average();
            float maxForecast = forecast.Max();
            int peakDayIndex = Array.IndexOf(forecast, maxForecast);

            // Logic 1: Detecting a significant upward trend
            if (avgForecast > avgHistory * 1.25)
            {
                return new Recommendation
                {
                    Title = "Increase Predicted",
                    Message = $"Your carbon footprint is projected to rise by {Math.Round((avgForecast / avgHistory - 1) * 100)}% this week. Consider checking your browser extension's auto-tracking for high-usage sites.",
                    Severity = "critical"
                };
            }

            // Logic 2: Identifying a specific peak day in the next 7 days
            if (maxForecast > avgHistory * 1.5)
            {
                string peakDayName = DateTime.Now.AddDays(peakDayIndex + 1).DayOfWeek.ToString();
                return new Recommendation
                {
                    Title = "Upcoming Activity Peak",
                    Message = $"Our SSA model predicts a high emission spike this coming {peakDayName}. You might want to schedule large downloads or streaming for another time.",
                    Severity = "warning"
                };
            }

            // Logic 3: Positive reinforcement (Stability)
            if (avgForecast <= avgHistory)
            {
                return new Recommendation
                {
                    Title = "Great Progress!",
                    Message = "Your digital habits are stabilizing. Based on your current trend, you are likely to stay within your sustainability goals this week.",
                    Severity = "success"
                };
            }

            // Default fallback
            return new Recommendation
            {
                Title = "EcoTrack Insight",
                Message = "Your digital footprint is currently within the normal range. Continue using the dashboard to monitor real-time changes.",
                Severity = "success"
            };
        }
    }
}