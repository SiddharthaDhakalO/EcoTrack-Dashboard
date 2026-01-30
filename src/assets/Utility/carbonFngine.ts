const EMISSION_FACTORS = {
  'Streaming': 0.077, // High: Video data
  'Music': 0.02,     // Medium: Audio data
  'Email': 0.004,    // Low: Text/Metadata
  'Communication': 0.01, // Low: Text/Images
  'Browsing': 0.02,   // Standard
};

export const calculateCarbon = (type: string, durationMinutes: number): number => {
  const factor = EMISSION_FACTORS[type as keyof typeof EMISSION_FACTORS] || 0.02;
  return (durationMinutes / 60) * factor;

  // switch (type) {
  //   case 'Streaming': return hours * FACTORS.STREAMING_HD;
  //   case 'Video Call': return hours * FACTORS.VIDEO_CALL;
  //   case 'Browsing': return hours * FACTORS.BROWSING_LIGHT;
  //   default: return hours * 0.01;
  // }
};