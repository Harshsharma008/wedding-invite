import type { CoupleConfig } from "@/types/wedding";

/**
 * Parses a time string like "07:00 PM" or "19:00" into 24-hour { hours, minutes }.
 */
export function parseTimeString(timeStr?: string): { hours: number; minutes: number } {
  if (!timeStr) return { hours: 19, minutes: 0 };
  const cleaned = timeStr.trim().toUpperCase();
  const match = cleaned.match(/^(\d{1,2}):(\d{2})(?:\s*(AM|PM))?$/);
  if (!match) return { hours: 19, minutes: 0 };

  let hours = parseInt(match[1], 10);
  const minutes = parseInt(match[2], 10);
  const meridiem = match[3];

  if (meridiem === "PM" && hours < 12) hours += 12;
  if (meridiem === "AM" && hours === 12) hours = 0;

  return { hours, minutes };
}

/**
 * Computes the UTC epoch timestamp (ms) for a date + time in a given IANA timezone.
 */
export function getTargetTimestampInTimezone(
  dateStr: string,
  timeStr: string | undefined,
  timeZone: string = "Asia/Kolkata"
): number {
  const [year, month, day] = dateStr.split("-").map((part) => parseInt(part, 10));
  if (!year || !month || !day) {
    return Date.now();
  }

  const { hours, minutes } = parseTimeString(timeStr);

  // Start with a UTC guess and refine using Intl.DateTimeFormat in the target timezone
  const utcGuess = Date.UTC(year, month - 1, day, hours, minutes, 0);

  try {
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const parts = formatter.formatToParts(new Date(utcGuess));
    const getPart = (type: string) =>
      parseInt(parts.find((p) => p.type === type)?.value || "0", 10);

    const tzAsUtc = Date.UTC(
      getPart("year"),
      getPart("month") - 1,
      getPart("day"),
      getPart("hour") === 24 ? 0 : getPart("hour"),
      getPart("minute"),
      getPart("second")
    );
    const offsetMs = tzAsUtc - utcGuess;
    return utcGuess - offsetMs;
  } catch {
    // Fallback to +05:30 if timezone is unsupported
    return utcGuess - (5 * 60 + 30) * 60 * 1000;
  }
}

/**
 * Formats an ISO YYYY-MM-DD date string deterministically without locale drift.
 */
export function formatWeddingDate(
  dateStr: string,
  options: { includeDay?: boolean; shortMonth?: boolean } = {}
): string {
  const { includeDay = false, shortMonth = false } = options;
  const parts = dateStr.split("-").map((p) => parseInt(p, 10));
  if (parts.length !== 3 || parts.some(Number.isNaN)) return dateStr;

  const [year, month, day] = parts;
  const dateObj = new Date(Date.UTC(year, month - 1, day, 12, 0, 0));

  const monthNamesFull = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const monthNamesShort = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const dayNames = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

  const monthLabel = shortMonth
    ? monthNamesShort[month - 1]
    : monthNamesFull[month - 1];
  const formatted = `${day} ${monthLabel} ${year}`;

  if (includeDay) {
    const weekday = dayNames[dateObj.getUTCDay()];
    return `${weekday}, ${formatted}`;
  }
  return formatted;
}

export function getWeekdayName(dateStr: string): string {
  const parts = dateStr.split("-").map((p) => parseInt(p, 10));
  if (parts.length !== 3 || parts.some(Number.isNaN)) return "";
  const [year, month, day] = parts;
  const dateObj = new Date(Date.UTC(year, month - 1, day, 12, 0, 0));
  const dayNames = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  return dayNames[dateObj.getUTCDay()] ?? "";
}

/**
 * Generates royal couple monogram initials dynamically from couple configuration.
 */
export function getCoupleInitials(couple: CoupleConfig): string {
  if (couple.monogram?.trim()) return couple.monogram.trim();
  const groomInitial = couple.groom.trim().charAt(0).toUpperCase();
  const brideInitial = couple.bride.trim().charAt(0).toUpperCase();
  return `${groomInitial} & ${brideInitial}`;
}

export function getCoupleCompactMonogram(couple: CoupleConfig): string {
  const groomInitial = couple.groom.trim().charAt(0).toUpperCase();
  const brideInitial = couple.bride.trim().charAt(0).toUpperCase();
  return `${groomInitial}${brideInitial}`;
}
