/** How the docs turn plain YAML into dates. See `castMap` in their `ComponentCode.vue`. */
const casts: Record<string, (value: never) => string> = {
  DateValue: (value: number[]) => toDate("CalendarDate", value),
  "DateValue[]": (value: number[][]) =>
    `[${value.map((date) => toDate("CalendarDate", date)).join(", ")}]`,
  DateRange: (value: Range) => toRange("CalendarDate", value),
  TimeValue: (value: number[]) => toDate("Time", value),
  TimeRangeValue: (value: Range) => toRange("Time", value),
};

interface Range {
  start: number[];
  end: number[];
}

const toDate = (type: string, parts: number[]) => `new ${type}(${parts.join(", ")})`;
const toRange = (type: string, { start, end }: Range) =>
  `{ start: ${toDate(type, start)}, end: ${toDate(type, end)} }`;

export function toExpression(value: unknown, cast?: string): string {
  if (cast === undefined) return JSON.stringify(value) ?? "undefined";
  const convert = casts[cast];
  if (!convert) throw new Error(`The docs use a cast this tool does not know: ${cast}`);
  return convert(value as never);
}
