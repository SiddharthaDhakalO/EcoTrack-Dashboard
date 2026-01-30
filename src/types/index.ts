export interface Activity {
    id: number;
    type: string;
    duration: number;
    carbonProduced: number;
    timestamp?: string | number;
    source?: 'manual' | 'extension'; // Track where the activity came from
    serviceName?: string; // Service name from extension (e.g., "YouTube", "Netflix")
}
