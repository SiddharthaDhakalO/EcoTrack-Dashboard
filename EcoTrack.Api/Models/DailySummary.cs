namespace EcoTrack.Api.Models
{
    public class DailySummary
    {
        public int Id { get; set; }
        public string UserId { get; set; } = string.Empty;
        public DateTime Date { get; set; }

        // Total values for the day (The "Features" for your AI)
        public double TotalCarbon { get; set; }
        public double TotalStreamingDuration { get; set; }
        public double TotalBrowsingDuration { get; set; }
        public int TotalSessions { get; set; }

        // This helps the AI learn patterns
        public DayOfWeek DayOfWeek => Date.DayOfWeek;
    }
}
