import { addDays, format } from "date-fns";
import type { DateLib } from "react-day-picker";

const numbers = new Intl.DateTimeFormat("en-u-ca-persian", {
  year: "numeric",
  month: "numeric",
  day: "numeric",
});
const monthNames = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { month: "long" });

function toPersian(date: Date) {
  const parts = numbers.formatToParts(date);
  const read = (type: string) => Number(parts.find((part) => part.type === type)!.value);
  return { year: read("year"), month: read("month") - 1, day: read("day") };
}

const daysBefore = (month: number) => month * 30 + Math.min(month, 6);

/** The first day of a month, counted from 0. Months past the end of a year reach the next one. */
function firstOf(year: number, month: number) {
  const wantedYear = year + Math.floor(month / 12);
  const wantedMonth = ((month % 12) + 12) % 12;
  // The Persian year starts between 19 and 22 March.
  let newYear = new Date(wantedYear + 621, 2, 19);
  while (toPersian(newYear).year < wantedYear) newYear = addDays(newYear, 1);
  return addDays(newYear, daysBefore(wantedMonth));
}

function withMonth(date: Date, year: number, month: number) {
  const first = firstOf(year, month);
  const lastDay = toPersian(addDays(firstOf(year, month + 1), -1)).day;
  return addDays(first, Math.min(toPersian(date).day, lastDay) - 1);
}

const monthsSinceZero = (date: Date) => {
  const { year, month } = toPersian(date);
  return year * 12 + month;
};

function moveMonths(date: Date, amount: number) {
  const { year, month } = toPersian(date);
  return withMonth(date, year, month + amount);
}

/** What React DayPicker asks of a calendar system, answered for the Persian one. */
export const persianDateLib: Partial<typeof DateLib.prototype> = {
  newDate: (year, month, day) => addDays(firstOf(year, month), day - 1),
  getYear: (date) => toPersian(date).year,
  getMonth: (date) => toPersian(date).month,
  setYear: (date, year) => withMonth(date, year, toPersian(date).month),
  setMonth: (date, month) => withMonth(date, toPersian(date).year, month),
  addMonths: moveMonths,
  addYears: (date, amount) => moveMonths(date, amount * 12),
  startOfMonth: (date) => firstOf(toPersian(date).year, toPersian(date).month),
  endOfMonth: (date) => addDays(firstOf(toPersian(date).year, toPersian(date).month + 1), -1),
  startOfYear: (date) => firstOf(toPersian(date).year, 0),
  endOfYear: (date) => addDays(firstOf(toPersian(date).year + 1, 0), -1),
  isSameMonth: (left, right) => monthsSinceZero(left) === monthsSinceZero(right),
  isSameYear: (left, right) => toPersian(left).year === toPersian(right).year,
  differenceInCalendarMonths: (left, right) => monthsSinceZero(left) - monthsSinceZero(right),
  format: (date, pattern, options) => {
    if (pattern === "d") return String(toPersian(date).day);
    if (pattern === "LLLL y") return `${monthNames.format(date)} ${toPersian(date).year}`;
    return format(date, pattern, options);
  },
};
