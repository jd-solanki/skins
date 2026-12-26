import type { DateRange } from "react-day-picker";
import { useState } from "react";

import { ComponentPage, Example } from "@/components/example";
import { Calendar } from "@/components/ui/calendar";

const june = (day: number) => new Date(2025, 5, day);
const booked = [june(16), june(17), june(18)];

export default function CalendarPage() {
  const [date, setDate] = useState<Date | undefined>(june(12));
  const [dates, setDates] = useState<Date[] | undefined>([june(3), june(12), june(20)]);
  const [range, setRange] = useState<DateRange | undefined>({ from: june(10), to: june(20) });
  const [longRange, setLongRange] = useState<DateRange | undefined>({
    from: june(12),
    to: new Date(2025, 6, 12),
  });

  return (
    <ComponentPage slug="calendar">
      <Example name="Default">
        <Calendar
          mode="single"
          defaultMonth={june(1)}
          selected={date}
          onSelect={setDate}
          className="rounded-lg border"
        />
      </Example>
      <Example name="Multiple">
        <Calendar
          mode="multiple"
          defaultMonth={june(1)}
          selected={dates}
          onSelect={setDates}
          className="rounded-lg border"
        />
      </Example>
      <Example name="Range">
        <Calendar
          mode="range"
          defaultMonth={june(1)}
          selected={range}
          onSelect={setRange}
          className="rounded-lg border"
        />
      </Example>
      <Example name="Two Months">
        <Calendar
          mode="range"
          numberOfMonths={2}
          defaultMonth={june(1)}
          selected={longRange}
          onSelect={setLongRange}
          className="rounded-lg border"
        />
      </Example>
      <Example name="Disabled Dates">
        <Calendar
          mode="single"
          defaultMonth={june(1)}
          selected={date}
          onSelect={setDate}
          disabled={{ before: june(10) }}
          className="rounded-lg border"
        />
      </Example>
      <Example name="Booked Dates">
        <Calendar
          mode="single"
          defaultMonth={june(1)}
          selected={date}
          onSelect={setDate}
          disabled={booked}
          modifiers={{ booked }}
          modifiersClassNames={{ booked: "[&>button]:line-through opacity-100" }}
          className="rounded-lg border"
        />
      </Example>
      <Example name="Week Numbers">
        <Calendar
          mode="single"
          showWeekNumber
          defaultMonth={june(1)}
          selected={date}
          onSelect={setDate}
          className="rounded-lg border"
        />
      </Example>
      <Example name="Large Cells">
        <Calendar
          mode="single"
          defaultMonth={june(1)}
          selected={date}
          onSelect={setDate}
          className="rounded-lg border [--cell-size:--spacing(10)]"
        />
      </Example>
      <Example
        name="Month and Year Dropdowns"
        noCounterpart="Nuxt UI's Calendar has no dropdowns. Its heading is a button that switches to a grid of months, then of years."
      >
        <Calendar
          mode="single"
          captionLayout="dropdown"
          defaultMonth={june(1)}
          selected={date}
          onSelect={setDate}
          className="rounded-lg border"
        />
      </Example>
    </ComponentPage>
  );
}
