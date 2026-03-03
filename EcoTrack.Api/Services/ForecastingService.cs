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
            if (historicalData == null || historicalData.Count < 7)
            {
                throw new ArgumentException("At least 7 days of historical data is required for forecasting.", nameof(historicalData));
            }

            try
            {
                // 1. Prepare Data
                var dataView = _mlContext.Data.LoadFromEnumerable(historicalData);

                // 2. Define SSA Forecasting Pipeline
                // WindowSize = 7 to capture weekly cycles
                var forecastingPipeline = _mlContext.Forecasting.ForecastBySsa(
                    outputColumnName: "ForecastedCarbon",
                    inputColumnName: nameof(DailyCarbonData.CarbonValue),
                    windowSize: 7,
                    seriesLength: historicalData.Count,
                    trainSize: historicalData.Count,
                    horizon: 7, // Predict next 7 days
                    confidenceLevel: 0.95f);

                // 3. Train the Model
                var model = forecastingPipeline.Fit(dataView);

                // 4. Create Prediction Engine and Forecast
                var forecastingEngine = model.CreateTimeSeriesEngine<DailyCarbonData, CarbonForecast>(_mlContext);
                var forecast = forecastingEngine.Predict();

                return forecast;
            }
            catch (Exception ex)
            {
                throw new InvalidOperationException("Error during carbon forecasting prediction.", ex);
            }
        }
    }
}
