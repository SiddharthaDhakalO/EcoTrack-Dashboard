using Microsoft.ML;
using Microsoft.ML.Data;
using Microsoft.ML.Transforms.TimeSeries;
using EcoTrack.Api.Models;

namespace EcoTrack.Api.Services
{
    public class ForecastingService
    {
        private readonly MLContext _mlContext;

        public ForecastingService()
        {
            _mlContext = new MLContext();
        }

        public CarbonForecast PredictNextSevenDays(List<DailyCarbonData> historicalData)
        {
            // SSA requires at least enough points to fill the window + 2
            if (historicalData == null || historicalData.Count < 7)
            {
                throw new ArgumentException("At least 7 days of historical data is required.", nameof(historicalData));
            }

            try
            {
                // 1. Prepare Data
                // SSA performs better with more context, but keep it within a recent window (e.g., last 30 days)
                var dataToUse = historicalData.Count > 30 ? historicalData.TakeLast(30).ToList() : historicalData;
                var dataView = _mlContext.Data.LoadFromEnumerable(dataToUse);

                // 2. Define SSA Parameters
                // windowSize MUST be >= 2 and < seriesLength. 
                // For a 7-day minimum, a window of 3 or 4 is safest.
                int windowSize = Math.Max(2, Math.Min(dataToUse.Count / 2, 7));
                
                var forecastingPipeline = _mlContext.Forecasting.ForecastBySsa(
                    outputColumnName: nameof(CarbonForecast.ForecastedCarbon),
                    inputColumnName: nameof(DailyCarbonData.CarbonValue),
                    windowSize: windowSize,
                    seriesLength: dataToUse.Count,
                    trainSize: dataToUse.Count,
                    horizon: 7, 
                    confidenceLevel: 0.95f,
                    // CRITICAL: These must be named to match your CarbonForecast class properties
                    confidenceLowerBoundColumn: nameof(CarbonForecast.ConfidenceLowerBound),
                    confidenceUpperBoundColumn: nameof(CarbonForecast.ConfidenceUpperBound));

                // 3. Train and Create Engine
                var model = forecastingPipeline.Fit(dataView);
                var forecastingEngine = model.CreateTimeSeriesEngine<DailyCarbonData, CarbonForecast>(_mlContext);
                
                var forecast = forecastingEngine.Predict();

                if (forecast?.ForecastedCarbon == null || forecast.ForecastedCarbon.Length == 0)
                {
                    throw new InvalidOperationException("Model returned a null forecast.");
                }

                return forecast;
            }
            catch (Exception ex)
            {
                // DEVELOPER TIP: Check your VS Code Terminal or Output window. 
                // This will print the EXACT reason (e.g., 'Series too short' or 'Rank must be positive')
                Console.WriteLine($"[SSA ML.NET ERROR]: {ex.Message}");
                if (ex.InnerException != null) 
                    Console.WriteLine($"[Inner Detail]: {ex.InnerException.Message}");

                throw new InvalidOperationException("Error during carbon forecasting prediction.", ex);
            }
        }
    }
}