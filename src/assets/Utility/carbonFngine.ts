// Emission factors in kgCO2e per minute (Estimated based on data transfer rates)
const SERVICE_FACTORS: Record<string, number> = {
  'YouTube': 0.013,    // High: 4K/HD Video
  'Netflix': 0.015,    // Very High: High-bitrate streaming
  'Spotify': 0.002,    // Low: Audio only
  'Gmail': 0.0001,     // Minimal: Text/Metadata
  'WhatsApp': 0.0005,  // Minimal: Instant Messaging
  'Google Search': 0.001, // Low: Standard Web
  'Default': 0.002     // Standard browsing
};

export const calculateCarbon = (serviceName: string, durationMinutes: number): number => {
  const factor = SERVICE_FACTORS[serviceName] || SERVICE_FACTORS['Default'];
  return durationMinutes * factor;
};