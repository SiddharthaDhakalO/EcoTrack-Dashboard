// Scientifically grounded constants (Global Averages)
const CO2_PER_GB = 0.06; // kg CO2
const CO2_PER_HOUR_VIDEO_CALL = 0.15; // kg CO2 (Average for 1080p)

export const calculateCarbon = (type: string, durationMinutes: number): number => {
  const hours = durationMinutes / 60;

  switch (type) {
    case 'Streaming':
      // Assuming average HD streaming uses 3GB/hour
      return hours * 3 * CO2_PER_GB;
    case 'Video Call':
      return hours * CO2_PER_HOUR_VIDEO_CALL;
    case 'Email':
      // A standard email is roughly 0.004kg CO2
      return (durationMinutes / 2) * 0.004; 
    case 'Browsing':
      // Assuming 0.5GB per hour of active browsing
      return hours * 0.5 * CO2_PER_GB;
    default:
      return 0;
  }
};