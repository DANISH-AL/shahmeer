export function localClock(timeZone: string) {
  const clock = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
  return (now: Date) => clock.format(now);
}
