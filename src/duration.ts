/**
 * Formats a non-negative duration in milliseconds as a compact, human-readable string built from
 * hour, minute and second components (e.g. "1m 30s", "2h 5m 10s").
 *
 * Zero components are omitted, so the output carries only the units that actually contribute:
 * "1h" rather than "1h 0m 0s". The smallest unit is one second; inputs shorter than a second
 * (including zero and negative values) render as "0s".
 *
 * @param milliseconds The duration to format, in milliseconds.
 * @returns The compact duration string with single-space-separated components.
 */
export function formatDuration(milliseconds: number): string {
  const totalSeconds = Math.floor(milliseconds / 1000);
  if (totalSeconds <= 0) {
    return '0s';
  }
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const parts: string[] = [];
  if (hours > 0) {
    parts.push(`${hours}h`);
  }
  if (minutes > 0) {
    parts.push(`${minutes}m`);
  }
  if (seconds > 0) {
    parts.push(`${seconds}s`);
  }
  return parts.length > 0 ? parts.join(' ') : '0s';
}
