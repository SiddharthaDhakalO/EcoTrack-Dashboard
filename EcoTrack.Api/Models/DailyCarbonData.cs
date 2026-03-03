using Microsoft.ML.Data;

namespace EcoTrack.Api.Models
{
    public class DailyCarbonData
    {
        [LoadColumn(0)]
        [ColumnName("CarbonValue")]
        public float CarbonValue { get; set; }

        [LoadColumn(1)]
        public DateTime Date { get; set; }
    }
}
