/**
 * Format a future date into a human-readable time difference from now
 * @param resetTime - The future date/time as ISO string
 * @returns Human-readable string like "in 2 hours", "in 45 minutes"
 */
export function formatResetTime(resetTime: string): string {
  const date = new Date(resetTime);
  const now = new Date();
  const diffMs = date.getTime() - now.getTime();
  const diffMinutes = Math.ceil(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));

  if (diffMinutes <= 0) {
    return "soon";
  } else if (diffMinutes === 1) {
    return "in 1 minute";
  } else if (diffMinutes < 60) {
    return `in ${diffMinutes} minutes`;
  } else if (diffHours === 1) {
    const remainingMinutes = diffMinutes - 60;
    if (remainingMinutes === 0) {
      return "in 1 hour";
    } else if (remainingMinutes === 1) {
      return "in 1 hour and 1 minute";
    } else {
      return `in 1 hour and ${remainingMinutes} minutes`;
    }
  } else if (diffHours < 24) {
    return `in ${diffHours} hours`;
  } else {
    const days = Math.floor(diffHours / 24);
    return `in ${days} day${days > 1 ? "s" : ""}`;
  }
}
