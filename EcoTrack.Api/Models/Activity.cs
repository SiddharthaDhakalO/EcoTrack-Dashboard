namespace EcoTrack.Api.Models
{
    public class Activity
    {
        public int Id { get; set; }
        public string UserId { get; set; } = string.Empty; // To link to a specific user
        public string Type { get; set; } = string.Empty;   // Streaming, Browsing, etc.
        public string ServiceName { get; set; } = string.Empty; // YouTube, Spotify
        public double Duration { get; set; }               // Minutes
        public double CarbonProduced { get; set; }         // Calculated value
        public string Source { get; set; } = "manual";     // "manual" or "extension"
        public DateTime Timestamp { get; set; } = DateTime.UtcNow;
    }
}