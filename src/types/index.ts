export interface Activity {
    id: number;
    userId?: string; // User ID for API integration
    type: string;
    duration: number;
    carbonProduced: number;
    timestamp?: string | number;
    source?: 'manual' | 'extension'; // Track where the activity came from
    serviceName?: string; // Service name from extension (e.g., "YouTube", "Netflix")
}
export interface DateSummaryDto {
  label: string;         // Match the JSON response from C#
  totalCarbon: number;
  totalDuration: number;
  activityCount: number;
}