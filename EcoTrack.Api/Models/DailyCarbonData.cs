using Microsoft.ML.Data;

namespace EcoTrack.Api.Models
{
    public class DailyCarbonData
    {
        [ColumnName("CarbonValue")]
        public float CarbonValue { get; set; }

        public DateTime Date { get; set; }
    }
}
