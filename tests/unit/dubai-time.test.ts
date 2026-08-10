import { formatDubaiTime } from "@/lib/time/dubai-time";

it("formats a fixed instant in Dubai time", () => {
  expect(formatDubaiTime(new Date("2026-08-10T08:05:00Z"))).toBe("12:05");
});

