// Emission factors in kgCO2e per minute.
// Keep frontend and extension aligned to avoid inconsistent values.
const FACTORS_BY_KEY: Record<string, number> = {
  YouTube: 0.013,
  Netflix: 0.015,
  Spotify: 0.002,
  Gmail: 0.001,
  WhatsApp: 0.0012,
  'Google Search': 0.002,
  Streaming: 0.013,
  Music: 0.002,
  Email: 0.001,
  Communication: 0.0012,
  Browsing: 0.002,
  Default: 0.002
};

export const calculateCarbon = (key: string, durationMinutes: number): number => {
  const safeDuration = Number.isFinite(durationMinutes) && durationMinutes > 0 ? durationMinutes : 0;
  const factor = FACTORS_BY_KEY[key] ?? FACTORS_BY_KEY.Default;
  return Number((safeDuration * factor).toFixed(6));
};
