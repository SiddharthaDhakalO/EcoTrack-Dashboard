
namespace EcoTrack.Api.Models
{
    public class DateSummaryDto
    {
        public DateTime Label { get; set; } // The Day, Week, or Month
        public double TotalCarbon { get; set; }
        public double TotalDuration { get; set; }
        public int ActivityCount { get; set; }
    }
}