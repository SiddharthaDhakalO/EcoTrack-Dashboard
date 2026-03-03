using Microsoft.ML.Data;

namespace EcoTrack.Api.Models
{
    public class CarbonForecast
    {
        [ColumnName("ForecastedCarbon")]
        public float[]? ForecastedCarbon { get; set; }

        [ColumnName("ConfidenceLowerBound")]
        public float[]? ConfidenceLowerBound { get; set; }

        [ColumnName("ConfidenceUpperBound")]
        public float[]? ConfidenceUpperBound { get; set; }
    }
}
