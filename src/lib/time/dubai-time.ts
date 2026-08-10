const formatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Dubai",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

export function formatDubaiTime(date: Date): string {
  return formatter.format(date);
}
