/** Opening and closing time, "09:00" to "17:30". A close at or before the open is after midnight. */
export type Shift = readonly [open: string, close: string];
/** Shifts for each day, Sunday first, to match `Date.getDay()`. */
export type Week = readonly (readonly Shift[])[];

export type ShopStatus =
  | { open: true; until: string; minutes: number }
  | { open: false; opens: string; daysAway: number; day: number };

const DAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const DAY = `(?:${DAYS.join("|")})`;
const DAY_LIST = `${DAY}(?:-${DAY})?(?:,\\s*${DAY}(?:-${DAY})?)*`;
const SHIFT = String.raw`\d{1,2}:\d{2}-\d{1,2}:\d{2}`;
const RULE = new RegExp(`^(${DAY_LIST})?\\s*(${SHIFT}(?:,\\s*${SHIFT})*|off|closed|24/7)$`);
const HOLIDAY_RULE = /^(PH|SH)\b/;

/** Small letters, loose spaces, holidays among the days, and commas where rules should part. */
const tidied = (text: string) =>
  text
    .replace(/\b(mo|tu|we|th|fr|sa|su)\b/gi, (day) => day.charAt(0).toUpperCase() + day.slice(1))
    .replace(/\b(off|closed)\b/gi, (word) => word.toLowerCase())
    .replace(/\s*-\s*/g, "-")
    .replace(/,\s*PH\b|\b(?:PH|SH),\s*/g, "")
    .replace(new RegExp(`(?<=\\d|off|closed),\\s*(?=${DAY}\\b)`, "g"), ";");

const DAY_MINUTES = 24 * 60;

function daysIn(list: string | undefined): number[] {
  if (!list) return DAYS.map((_, day) => day);
  return list.split(",").flatMap((part) => {
    const [from = "", to = from] = part.trim().split("-");
    const first = DAYS.indexOf(from);
    const length = (DAYS.indexOf(to) - first + 7) % 7;
    return Array.from({ length: length + 1 }, (_, step) => (first + step) % 7);
  });
}

function shiftsIn(hours: string): Shift[] {
  if (hours === "24/7") return [["00:00", "24:00"]];
  if (!hours.includes(":")) return [];
  return hours.split(",").map((shift) => {
    const [open = "", close = ""] = shift.trim().split("-");
    return [open.padStart(5, "0"), close.padStart(5, "0")];
  });
}

/** Reads OpenStreetMap opening hours. Null for anything seasonal or unclear: never guess hours. */
export function parseOpeningHours(text: string): Week | null {
  const rules = tidied(text)
    .split(";")
    .map((rule) => rule.trim())
    .filter((rule) => rule && !HOLIDAY_RULE.test(rule))
    .map((rule) => RULE.exec(rule));
  if (rules.length === 0 || rules.includes(null)) return null;
  const week = rules.reduce<Week>(
    (before, rule) => {
      const days = daysIn(rule?.[1]);
      const shifts = shiftsIn(rule?.[2] ?? "");
      return before.map((earlier, day) => (days.includes(day) ? shifts : earlier));
    },
    DAYS.map(() => []),
  );
  // "Su off" alone says when it is shut, not when it is open.
  return week.some((shifts) => shifts.length > 0) ? week : null;
}

/** Whether a shop is open day and night, all week. */
export const neverCloses = (week: Week) =>
  week.every((shifts) => shifts.some(([open, close]) => open === "00:00" && close === "24:00"));

/** Minutes since midnight. */
export const minutesAt = (time: string) => {
  const [hours = 0, minutes = 0] = time.split(":").map(Number);
  return hours * 60 + minutes;
};

/** The day and minute it is in a place. */
export function clockIn(timeZone: string, now: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const part = (type: string) => parts.find((entry) => entry.type === type)?.value ?? "";
  return {
    day: DAYS.indexOf(part("weekday").slice(0, 2)),
    minute: minutesAt(`${part("hour")}:${part("minute")}`),
  };
}

/**
 * Whether a shop is open now, in its own time zone. Null when it lists no hours at all.
 *
 * shortcut: counts in the shop's clock time, so in the night the clocks change the minutes left are
 * an hour out. To be mended when a shop that is open at that hour gets a page.
 */
export function shopStatus(week: Week, now: Date, timeZone: string): ShopStatus | null {
  const { day, minute } = clockIn(timeZone, now);
  // Measured from last midnight, so yesterday's late shift and next week's first one line up.
  const shifts = Array.from({ length: 9 }, (_, step) => step - 1).flatMap((daysAway) => {
    const shopDay = (day + daysAway + 7) % 7;
    return (week[shopDay] ?? []).map(([open, close]) => {
      const starts = daysAway * DAY_MINUTES + minutesAt(open);
      const length = minutesAt(close) - minutesAt(open);
      return {
        open,
        close,
        daysAway,
        day: shopDay,
        starts,
        ends: starts + (length > 0 ? length : length + DAY_MINUTES),
      };
    });
  });
  const current = shifts.find((shift) => shift.starts <= minute && minute < shift.ends);
  if (current) {
    // A night out is often listed as two shifts that meet at midnight.
    const last = shifts.reduce(
      (until, shift) => (shift.starts <= until.ends && shift.ends > until.ends ? shift : until),
      current,
    );
    return { open: true, until: last.close, minutes: last.ends - minute };
  }
  const next = shifts.find((shift) => shift.starts > minute);
  return next ? { open: false, opens: next.open, daysAway: next.daysAway, day: next.day } : null;
}

/** "17:30" as people say it: 5:30 pm. */
export function clockTime(time: string): string {
  const minutes = minutesAt(time) % DAY_MINUTES;
  if (minutes === 0) return "midnight";
  if (minutes === 12 * 60) return "noon";
  const hour = Math.floor(minutes / 60);
  const past = minutes % 60;
  return `${hour % 12 || 12}${past ? `:${String(past).padStart(2, "0")}` : ""} ${hour < 12 ? "am" : "pm"}`;
}

export const dayName = (day: number, locale: string) =>
  // 3 January 2027 was a Sunday.
  new Intl.DateTimeFormat(locale, { weekday: "long", timeZone: "UTC" }).format(
    Date.UTC(2027, 0, 3 + day),
  );

const counted = (count: number, unit: string) =>
  count === 0 ? [] : [`${count} ${unit}${count === 1 ? "" : "s"}`];

/** Keeps a number and what it counts on one line: 12 hours, 5:30 pm. */
const unbroken = (text: string) => text.replaceAll(/(\d) /g, "$1\u00a0");

/** Fills `{until}` and `{left}`, or `{when}` and `{opens}`, in a shop's own wording. */
export function describeStatus(
  status: ShopStatus,
  words: { open: string; closed?: string | undefined },
  locale: string,
): string {
  if (status.open) {
    const left = [
      ...counted(Math.floor(status.minutes / 60), "hour"),
      ...counted(status.minutes % 60, "minute"),
    ].join(" ");
    return unbroken(words.open.replace("{until}", clockTime(status.until)).replace("{left}", left));
  }
  const when = ["today", "tomorrow"][status.daysAway] ?? `on ${dayName(status.day, locale)}`;
  return unbroken(
    (words.closed ?? "").replace("{when}", when).replace("{opens}", clockTime(status.opens)),
  );
}

/** The week as a visitor would say it: neighbouring days with the same hours share a row. */
export function hoursRows(week: Week, locale: string): { days: string; hours: string }[] {
  const mondayFirst = [1, 2, 3, 4, 5, 6, 0];
  const groups = mondayFirst.reduce<{ days: number[]; hours: string }[]>((rows, day) => {
    const shifts = week[day] ?? [];
    const allDay = shifts.some(([open, close]) => open === "00:00" && close === "24:00");
    const hours = allDay
      ? "Open all day and night"
      : shifts.map(([open, close]) => `${clockTime(open)} to ${clockTime(close)}`).join(", ") ||
        "Closed";
    const last = rows.at(-1);
    return last?.hours === hours
      ? [...rows.slice(0, -1), { days: [...last.days, day], hours }]
      : [...rows, { days: [day], hours }];
  }, []);
  return groups.map(({ days, hours }) => {
    const [first = 0, last = first] = [days[0], days.at(-1)];
    if (days.length === 7) return { days: "Every day", hours };
    if (days.length === 1) return { days: dayName(first, locale), hours };
    const joined = days.length === 2 ? "and" : "to";
    return { days: `${dayName(first, locale)} ${joined} ${dayName(last, locale)}`, hours };
  });
}
