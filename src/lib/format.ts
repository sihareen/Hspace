const DATE_TIME_ZONE = "Asia/Jakarta";

/** "12 OCT" — compact table date, fixed to the owner's timezone. */
export function formatAdminDate(date: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    timeZone: DATE_TIME_ZONE,
  })
    .format(date)
    .toUpperCase();
}

/** "12 OCT · 14:02" — activity log timestamp. */
export function formatAdminTimestamp(date: Date) {
  const time = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: DATE_TIME_ZONE,
  }).format(date);

  return `${formatAdminDate(date)} · ${time}`;
}

/** "3d 04h" — process uptime. */
export function formatDuration(totalSeconds: number) {
  const seconds = Math.max(0, Math.floor(totalSeconds));
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);

  if (days > 0) return `${days}d ${String(hours).padStart(2, "0")}h`;
  if (hours > 0) return `${hours}h ${String(minutes).padStart(2, "0")}m`;
  return `${minutes}m`;
}

export function formatBytes(bytes: number) {
  if (bytes <= 0) return "0 KB";

  const units = ["B", "KB", "MB", "GB"];
  const exponent = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  const value = bytes / 1024 ** exponent;
  const digits = value >= 10 || exponent === 0 ? 0 : 1;

  return `${value.toFixed(digits)} ${units[exponent]}`;
}
