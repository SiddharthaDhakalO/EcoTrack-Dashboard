export const formatDuration = (decimalMinutes: number) => {
  if (decimalMinutes < 1) {
    const seconds = Math.round(decimalMinutes * 60);
    return `${seconds}s`;
  }
  const mins = Math.floor(decimalMinutes);
  const secs = Math.round((decimalMinutes - mins) * 60);
  return secs > 0 ? `${mins}m ${secs}s` : `${mins}m`;
};

export const parseEcoTimestamp = (timestamp?: string | number): Date | null => {
  if (timestamp === undefined || timestamp === null) return null;

  if (typeof timestamp === 'number') {
    const date = new Date(timestamp);
    return Number.isNaN(date.getTime()) ? null : date;
  }

  const raw = timestamp.trim();
  if (!raw) return null;

  // If backend returns DateTime without timezone (e.g. "2026-03-04T10:15:00"),
  // treat it as UTC to avoid local-time misinterpretation in browser parsing.
  const hasZone = /[zZ]$|[+\-]\d{2}:\d{2}$/.test(raw);
  const normalized = hasZone ? raw : `${raw}Z`;
  const date = new Date(normalized);
  return Number.isNaN(date.getTime()) ? null : date;
};

export const formatDateTime = (timestamp?: string | number): string => {
  const date = parseEcoTimestamp(timestamp);
  if (!date) return 'Unknown';

  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
};

export const formatCarbon = (kg: number) => {
  if (!Number.isFinite(kg)) return '0 g';
  if (kg <= 0) return '0 g';
  if (kg < 0.001) return `${(kg * 1000).toFixed(2)} g`;
  if (kg < 1) return `${kg.toFixed(4)} kg`;
  return `${kg.toFixed(3)} kg`;
};
