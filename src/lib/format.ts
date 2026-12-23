const NUMBER_FORMATTER = new Intl.NumberFormat('en-US');

const DATE_FORMATTER = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});

export function formatCount(value: number): string {
  return NUMBER_FORMATTER.format(value);
}

export function formatApproxMilestone(total: number): string {
  if (!Number.isFinite(total) || total <= 0) return '0';
  if (total < 100) return `${Math.floor(total / 10) * 10}+`;
  return `${Math.floor(total / 100) * 100}+`;
}

export function formatUtcDateLabel(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return 'Recently';
  return DATE_FORMATTER.format(date);
}
