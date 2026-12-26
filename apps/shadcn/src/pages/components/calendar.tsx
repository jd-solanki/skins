import { addDays } from "date-fns";
import { Clock2Icon } from "lucide-react";
import { useState } from "react";
import type { DateRange } from "react-day-picker";

import { ComponentPage, Example } from "@/components/example";
import { Button } from "@/components/ui/button";
import { Calendar, CalendarDayButton } from "@/components/ui/calendar";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import PersianCalendar from "@/examples/calendar/persian-calendar";

/** The docs show today. A fixed day keeps both apps and every measurement alike. */
const today = new Date(2025, 5, 12);
const june = (day: number) => new Date(2025, 5, day);

export default function CalendarPage() {
  const [date, setDate] = useState<Date | undefined>(today);
  const [dates, setDates] = useState<Date[] | undefined>([june(3), june(12), june(20)]);

  return (
    <ComponentPage slug="calendar">
      <Example name="Demo" docs="calendar-demo">
        <CalendarDemo />
      </Example>
      <Example name="Persian Calendar" docs="calendar-hijri">
        <PersianCalendar />
      </Example>
      <Example name="Basic" docs="calendar-basic">
        <Calendar mode="single" defaultMonth={today} className="rounded-lg border" />
      </Example>
      <Example name="Range Calendar" docs="calendar-range">
        <CalendarRange />
      </Example>
      <Example name="Month and Year Selector" docs="calendar-caption">
        <Calendar
          mode="single"
          defaultMonth={today}
          captionLayout="dropdown"
          className="rounded-lg border"
        />
      </Example>
      <Example name="Presets" docs="calendar-presets">
        <CalendarWithPresets />
      </Example>
      <Example name="Date and Time Picker" docs="calendar-time">
        <CalendarWithTime />
      </Example>
      <Example name="Booked dates" docs="calendar-booked-dates">
        <CalendarBookedDates />
      </Example>
      <Example name="Custom Cell Size" docs="calendar-custom-days">
        <CalendarCustomDays />
      </Example>
      <Example name="Week Numbers" docs="calendar-week-numbers">
        <CalendarWeekNumbers />
      </Example>
      <Example name="Multiple">
        <Calendar
          mode="multiple"
          defaultMonth={today}
          selected={dates}
          onSelect={setDates}
          className="rounded-lg border"
        />
      </Example>
      <Example name="Disabled Dates">
        <Calendar
          mode="single"
          defaultMonth={today}
          selected={date}
          onSelect={setDate}
          disabled={{ before: june(10) }}
          className="rounded-lg border"
        />
      </Example>
      <Example name="Large Cells">
        <Calendar
          mode="single"
          defaultMonth={today}
          selected={date}
          onSelect={setDate}
          className="rounded-lg border [--cell-size:--spacing(10)]"
        />
      </Example>
      <Example
        name="Month and Year Views"
        noCounterpart="shadcn/ui's Calendar cannot switch to a grid of months or years, and has no buttons that move by a year."
      />
    </ComponentPage>
  );
}

function CalendarDemo() {
  const [date, setDate] = useState<Date | undefined>(today);

  return (
    <Calendar
      mode="single"
      defaultMonth={today}
      selected={date}
      onSelect={setDate}
      className="rounded-lg border"
      captionLayout="dropdown"
    />
  );
}

function CalendarRange() {
  const [dateRange, setDateRange] = useState<DateRange | undefined>({
    from: new Date(2025, 0, 12),
    to: addDays(new Date(2025, 0, 12), 30),
  });

  return (
    <Calendar
      mode="range"
      defaultMonth={dateRange?.from}
      selected={dateRange}
      onSelect={setDateRange}
      numberOfMonths={2}
      className="rounded-lg border"
    />
  );
}

function CalendarWithPresets() {
  const [date, setDate] = useState<Date | undefined>(new Date(2025, 1, 12));
  const [currentMonth, setCurrentMonth] = useState<Date>(june(1));

  return (
    <Card className="mx-auto w-fit max-w-[300px]" size="sm">
      <CardContent>
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          month={currentMonth}
          onMonthChange={setCurrentMonth}
          fixedWeeks
          className="p-0 [--cell-size:--spacing(9.5)]"
        />
      </CardContent>
      <CardFooter className="flex flex-wrap gap-2 border-t">
        {[
          { label: "Today", value: 0 },
          { label: "Tomorrow", value: 1 },
          { label: "In 3 days", value: 3 },
          { label: "In a week", value: 7 },
          { label: "In 2 weeks", value: 14 },
        ].map((preset) => (
          <Button
            key={preset.value}
            variant="outline"
            size="sm"
            className="flex-1"
            onClick={() => {
              const newDate = addDays(today, preset.value);
              setDate(newDate);
              setCurrentMonth(new Date(newDate.getFullYear(), newDate.getMonth(), 1));
            }}
          >
            {preset.label}
          </Button>
        ))}
      </CardFooter>
    </Card>
  );
}

function CalendarWithTime() {
  const [date, setDate] = useState<Date | undefined>(today);

  return (
    <Card size="sm" className="mx-auto w-fit">
      <CardContent>
        <Calendar
          mode="single"
          defaultMonth={today}
          selected={date}
          onSelect={setDate}
          className="p-0"
        />
      </CardContent>
      <CardFooter className="border-t bg-card">
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="time-from">Start Time</FieldLabel>
            <InputGroup>
              <InputGroupInput
                id="time-from"
                type="time"
                step="1"
                defaultValue="10:30:00"
                className="appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
              />
              <InputGroupAddon>
                <Clock2Icon className="text-muted-foreground" />
              </InputGroupAddon>
            </InputGroup>
          </Field>
          <Field>
            <FieldLabel htmlFor="time-to">End Time</FieldLabel>
            <InputGroup>
              <InputGroupInput
                id="time-to"
                type="time"
                step="1"
                defaultValue="12:30:00"
                className="appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
              />
              <InputGroupAddon>
                <Clock2Icon className="text-muted-foreground" />
              </InputGroupAddon>
            </InputGroup>
          </Field>
        </FieldGroup>
      </CardFooter>
    </Card>
  );
}

function CalendarBookedDates() {
  const [date, setDate] = useState<Date | undefined>(new Date(2025, 0, 6));
  const bookedDates = Array.from({ length: 15 }, (_, i) => new Date(2025, 0, 12 + i));

  return (
    <Card className="mx-auto w-fit p-0">
      <CardContent className="p-0">
        <Calendar
          mode="single"
          defaultMonth={date}
          selected={date}
          onSelect={setDate}
          disabled={bookedDates}
          modifiers={{
            booked: bookedDates,
          }}
          modifiersClassNames={{
            booked: "[&>button]:line-through opacity-100",
          }}
        />
      </CardContent>
    </Card>
  );
}

function CalendarCustomDays() {
  const [range, setRange] = useState<DateRange | undefined>({
    from: new Date(2025, 11, 8),
    to: addDays(new Date(2025, 11, 8), 10),
  });

  return (
    <Card className="mx-auto w-fit p-0">
      <CardContent className="p-0">
        <Calendar
          mode="range"
          defaultMonth={range?.from}
          selected={range}
          onSelect={setRange}
          numberOfMonths={1}
          captionLayout="dropdown"
          className="[--cell-size:--spacing(10)] md:[--cell-size:--spacing(12)]"
          formatters={{
            formatMonthDropdown: (date) => {
              return date.toLocaleString("default", { month: "long" });
            },
          }}
          components={{
            DayButton: ({ children, modifiers, day, ...props }) => {
              const isWeekend = day.date.getDay() === 0 || day.date.getDay() === 6;

              return (
                <CalendarDayButton day={day} modifiers={modifiers} {...props}>
                  {children}
                  {!modifiers.outside && <span>{isWeekend ? "$120" : "$100"}</span>}
                </CalendarDayButton>
              );
            },
          }}
        />
      </CardContent>
    </Card>
  );
}

function CalendarWeekNumbers() {
  const [date, setDate] = useState<Date | undefined>(new Date(2025, 0, 12));

  return (
    <Card className="mx-auto w-fit p-0">
      <CardContent className="p-0">
        <Calendar
          mode="single"
          defaultMonth={date}
          selected={date}
          onSelect={setDate}
          showWeekNumber
        />
      </CardContent>
    </Card>
  );
}
