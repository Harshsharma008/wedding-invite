import { getTargetTimestampInTimezone } from "@/lib/date-utils";

export interface CalendarEventInput {
  title: string;
  description: string;
  location: string;
  date: string;
  startTime: string;
  endTime?: string;
  timezone?: string;
}

function formatGoogleCalendarUtcDate(timestampMs: number): string {
  const d = new Date(timestampMs);
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    `${d.getUTCFullYear()}` +
    `${pad(d.getUTCMonth() + 1)}` +
    `${pad(d.getUTCDate())}T` +
    `${pad(d.getUTCHours())}` +
    `${pad(d.getUTCMinutes())}` +
    `${pad(d.getUTCSeconds())}Z`
  );
}

/**
 * Builds a Google Calendar "Add Event" URL with accurate UTC conversion.
 */
export function buildGoogleCalendarUrl(event: CalendarEventInput): string {
  const tz = event.timezone || "Asia/Kolkata";
  const startMs = getTargetTimestampInTimezone(event.date, event.startTime, tz);
  let endMs = event.endTime
    ? getTargetTimestampInTimezone(event.date, event.endTime, tz)
    : startMs + 3 * 60 * 60 * 1000;

  if (endMs <= startMs) {
    endMs = startMs + 3 * 60 * 60 * 1000;
  }

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: event.title,
    dates: `${formatGoogleCalendarUtcDate(startMs)}/${formatGoogleCalendarUtcDate(endMs)}`,
    details: event.description,
    location: event.location,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
