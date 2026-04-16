public class UserSettings
{
    public int Id { get; set; }
    public string UserId { get; set; } = string.Empty;
    public double DailyGoal { get; set; } = 0.5; 
    public string PreferredTheme { get; set; } = "light";
}