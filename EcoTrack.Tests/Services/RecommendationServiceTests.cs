using EcoTrack.Api.Models;
using EcoTrack.Api.Services;
using Xunit;

namespace EcoTrack.Tests.Services
{
    /// <summary>
    /// Unit Tests for RecommendationService (6.3 Unit Testing)
    /// </summary>
    public class RecommendationServiceTests
    {
        private readonly RecommendationService _service;

        public RecommendationServiceTests()
        {
            _service = new RecommendationService();
        }

        // TC-U-01: Null forecast returns default recommendation
        [Fact]
        public void GetRecommendation_NullForecast_ReturnsPendingRecommendation()
        {
            // Arrange
            float[]? forecast = null;
            var history = new List<float> { 1.0f, 2.0f };

            // Act
            var result = _service.GetRecommendation(forecast!, history);

            // Assert
            Assert.NotNull(result);
            Assert.Equal("Data Analysis Pending", result.Title);
            Assert.Equal("success", result.Severity);
        }

        // TC-U-02: Empty history returns default pending recommendation
        [Fact]
        public void GetRecommendation_EmptyHistory_ReturnsPendingRecommendation()
        {
            // Arrange
            var forecast = new float[] { 1.0f, 2.0f };
            var history = new List<float>();

            // Act
            var result = _service.GetRecommendation(forecast, history);

            // Assert
            Assert.Equal("Data Analysis Pending", result.Title);
            Assert.Equal("success", result.Severity);
        }

        // TC-U-03: Forecast > 125% of history average → Critical severity
        [Fact]
        public void GetRecommendation_ForecastMuchHigher_ReturnsCriticalRecommendation()
        {
            // Arrange - forecast is ~150% of history average (well above 125% threshold)
            var history = new List<float> { 2.0f, 2.0f, 2.0f }; // avg = 2.0
            var forecast = new float[] { 3.0f, 3.0f, 3.0f };    // avg = 3.0 (150% of history)

            // Act
            var result = _service.GetRecommendation(forecast, history);

            // Assert
            Assert.Equal("Increase Predicted", result.Title);
            Assert.Equal("critical", result.Severity);
            Assert.Contains("rise", result.Message, StringComparison.OrdinalIgnoreCase);
        }

        // TC-U-04: Stable or declining forecast → Success recommendation
        [Fact]
        public void GetRecommendation_StableForecast_ReturnsSuccessRecommendation()
        {
            // Arrange - forecast is same or lower than history
            var history = new List<float> { 3.0f, 3.0f, 3.0f }; // avg = 3.0
            var forecast = new float[] { 2.5f, 2.5f, 2.5f };    // avg = 2.5 (lower)

            // Act
            var result = _service.GetRecommendation(forecast, history);

            // Assert
            Assert.Equal("Great Progress!", result.Title);
            Assert.Equal("success", result.Severity);
        }

        // TC-U-05: Max forecast spike on a single day exceeds 150% of history avg → Warning
        [Fact]
        public void GetRecommendation_SingleDaySpike_ReturnsWarningRecommendation()
        {
            // Arrange:
            //   history avg = 2.0
            //   forecast avg = (2.0+2.0+2.0+2.0+2.0+2.0+5.0)/7 ≈ 2.43  → NOT > 125% of 2.0 (2.5)
            //   forecast max = 5.0  → IS > 150% of 2.0 (3.0)  ✔ spike branch
            var history = new List<float> { 2.0f, 2.0f, 2.0f, 2.0f, 2.0f }; // avg = 2.0
            var forecast = new float[] { 2.0f, 2.0f, 2.0f, 2.0f, 2.0f, 2.0f, 5.0f }; // avg ≈ 2.43, max = 5.0

            // Act
            var result = _service.GetRecommendation(forecast, history);

            // Assert
            Assert.Equal("Upcoming Activity Peak", result.Title);
            Assert.Equal("warning", result.Severity);
        }

        // TC-U-06: Recommendation object has all required properties
        [Fact]
        public void GetRecommendation_AlwaysReturnsCompleteRecommendation()
        {
            var history = new List<float> { 1.0f };
            var forecast = new float[] { 1.0f };

            var result = _service.GetRecommendation(forecast, history);

            Assert.NotNull(result.Title);
            Assert.NotNull(result.Message);
            Assert.NotNull(result.Severity);
            Assert.False(string.IsNullOrWhiteSpace(result.Title));
            Assert.False(string.IsNullOrWhiteSpace(result.Message));
        }
    }
}
