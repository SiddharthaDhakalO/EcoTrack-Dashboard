export const formatDuration = (decimalMinutes: number) => {
  if (decimalMinutes < 1) {
    const seconds = Math.round(decimalMinutes * 60);
    return `${seconds}s`;
  }
  const mins = Math.floor(decimalMinutes);
  const secs = Math.round((decimalMinutes - mins) * 60);
  return secs > 0 ? `${mins}m ${secs}s` : `${mins}m`;
};