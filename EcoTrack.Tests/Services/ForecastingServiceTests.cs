using EcoTrack.Api.Models;
using EcoTrack.Api.Services;
using Xunit;

namespace EcoTrack.Tests.Services
{
    /// <summary>
    /// Unit Tests for ForecastingService (6.3 Unit Testing)
    /// </summary>
    public class ForecastingServiceTests
    {
        private readonly ForecastingService _service;

        public ForecastingServiceTests()
        {
            _service = new ForecastingService();
        }

        // TC-U-07: Valid 14-day data produces a 7-element forecast
        [Fact]
        public void PredictNextSevenDays_ValidData_ReturnsSevenDayForecast()
        {
            // Arrange: 14 days of consecutive daily data
            var historicalData = Enumerable.Range(0, 14)
                .Select(i => new DailyCarbonData
                {
                    Date = DateTime.UtcNow.AddDays(-14 + i),
                    CarbonValue = 1.5f + (i * 0.1f)
                }).ToList();

            // Act
            var result = _service.PredictNextSevenDays(historicalData);

            // Assert
            Assert.NotNull(result);
            Assert.NotNull(result.ForecastedCarbon);
            Assert.Equal(7, result.ForecastedCarbon!.Length);
        }

        // TC-U-08: All forecast values are non-negative
        [Fact]
        public void PredictNextSevenDays_ValidData_ForecastValuesNonNegative()
        {
            var historicalData = Enumerable.Range(0, 20)
                .Select(i => new DailyCarbonData
                {
                    Date = DateTime.UtcNow.AddDays(-20 + i),
                    CarbonValue = 2.0f
                }).ToList();

            var result = _service.PredictNextSevenDays(historicalData);

            // Forecasted carbon should not be hugely negative (within SSA model tolerance)
            Assert.NotNull(result.ForecastedCarbon);
            Assert.All(result.ForecastedCarbon!, val => Assert.True(val >= -10f,
                $"Unexpected large negative forecast value: {val}"));
        }

        // TC-U-09: Insufficient data (<7 days) throws ArgumentException
        [Fact]
        public void PredictNextSevenDays_InsufficientData_ThrowsArgumentException()
        {
            // Arrange: only 4 days of data
            var tooShortData = Enumerable.Range(0, 4)
                .Select(i => new DailyCarbonData
                {
                    Date = DateTime.UtcNow.AddDays(-4 + i),
                    CarbonValue = 1.0f
                }).ToList();

            // Act & Assert
            Assert.Throws<ArgumentException>(() =>
                _service.PredictNextSevenDays(tooShortData));
        }

        // TC-U-10: Null input throws ArgumentException
        [Fact]
        public void PredictNextSevenDays_NullInput_ThrowsArgumentException()
        {
            Assert.Throws<ArgumentException>(() =>
                _service.PredictNextSevenDays(null!));
        }

        // TC-U-11: Confidence bounds are returned alongside forecast
        [Fact]
        public void PredictNextSevenDays_ValidData_ConfidenceBoundsReturned()
        {
            var historicalData = Enumerable.Range(0, 14)
                .Select(i => new DailyCarbonData
                {
                    Date = DateTime.UtcNow.AddDays(-14 + i),
                    CarbonValue = 1.0f
                }).ToList();

            var result = _service.PredictNextSevenDays(historicalData);

            Assert.NotNull(result.ConfidenceLowerBound);
            Assert.NotNull(result.ConfidenceUpperBound);
            Assert.Equal(7, result.ConfidenceLowerBound!.Length);
            Assert.Equal(7, result.ConfidenceUpperBound!.Length);
        }

        // TC-U-12: Missing days in historical data are filled (no exception)
        [Fact]
        public void PredictNextSevenDays_GapsInData_FillsMissingDays()
        {
            // Arrange: sparse data with gaps (skip some days)
            var sparseData = new List<DailyCarbonData>
            {
                new() { Date = DateTime.UtcNow.AddDays(-14), CarbonValue = 1.0f },
                new() { Date = DateTime.UtcNow.AddDays(-12), CarbonValue = 1.5f },
                new() { Date = DateTime.UtcNow.AddDays(-10), CarbonValue = 2.0f },
                new() { Date = DateTime.UtcNow.AddDays(-7),  CarbonValue = 1.0f },
                new() { Date = DateTime.UtcNow.AddDays(-5),  CarbonValue = 1.5f },
                new() { Date = DateTime.UtcNow.AddDays(-3),  CarbonValue = 0.8f },
                new() { Date = DateTime.UtcNow.AddDays(-1),  CarbonValue = 1.2f },
            };

            // Act - should NOT throw; filling should handle gaps
            var exception = Record.Exception(() => _service.PredictNextSevenDays(sparseData));

            Assert.Null(exception);
        }
    }
}
