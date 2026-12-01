export type CalendarView = "Month" | "Week" | "Agenda";

export function localToday(now = new Date()) {
  return [now.getFullYear(), now.getMonth() + 1, now.getDate()]
    .map((part, index) => String(part).padStart(index === 0 ? 4 : 2, "0")).join("-");
}

function civilDate(day: string) {
  return new Date(day + "T00:00:00Z");
}

function dateKey(date: Date) {
  return date.toISOString().slice(0, 10);
}

export function addDays(day: string, amount: number) {
  const date = civilDate(day);
  date.setUTCDate(date.getUTCDate() + amount);
  return dateKey(date);
}

export function startOfWeek(day: string, firstDay: "Monday" | "Sunday" = "Monday") {
  return addDays(day, -((civilDate(day).getUTCDay() + (firstDay === "Monday" ? 6 : 0)) % 7));
}

export function calendarDays(anchor: string, view: CalendarView, firstDay: "Monday" | "Sunday" = "Monday") {
  if (view === "Week") {
    return Array.from({ length: 7 }, (_, index) => addDays(startOfWeek(anchor, firstDay), index));
  }

  const first = anchor.slice(0, 7) + "-01";
  const next = shiftPeriod(first, "Month", 1);
  const start = view === "Month" ? startOfWeek(first, firstDay) : first;
  const length = (civilDate(next).getTime() - civilDate(start).getTime()) / 86_400_000;
  return Array.from({ length: view === "Month" ? Math.max(35, Math.ceil(length / 7) * 7) : length },
    (_, index) => addDays(start, index));
}

export function shiftPeriod(anchor: string, view: CalendarView, offset: number) {
  if (view === "Week") return addDays(anchor, offset * 7);
  const date = civilDate(anchor.slice(0, 7) + "-01");
  date.setUTCMonth(date.getUTCMonth() + offset);
  return dateKey(date);
}

export function formatCalendarDate(day: string, options: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat("en-US", { ...options, timeZone: "UTC" }).format(civilDate(day));
}
