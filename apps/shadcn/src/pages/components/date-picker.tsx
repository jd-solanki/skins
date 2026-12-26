import { CalendarIcon, ChevronDownIcon } from "lucide-react";
import { useState } from "react";
import type { DateRange } from "react-day-picker";

import { ComponentPage, Example } from "@/components/example";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

const june = (day: number) => new Date(2025, 5, day);

const formatDay = (date: Date) =>
  date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

export default function DatePickerPage() {
  const [empty, setEmpty] = useState<Date>();
  const [date, setDate] = useState<Date | undefined>(june(12));
  const [range, setRange] = useState<DateRange | undefined>({ from: june(10), to: june(20) });

  return (
    <ComponentPage slug="date-picker">
      <Example name="Default">
        <Popover>
          <PopoverTrigger
            render={
              <Button
                variant="outline"
                data-empty={!empty}
                className="w-[212px] justify-between text-left font-normal data-[empty=true]:text-muted-foreground"
              />
            }
          >
            {empty ? formatDay(empty) : "Pick a date"}
            <ChevronDownIcon data-icon="inline-end" />
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar mode="single" defaultMonth={june(1)} selected={empty} onSelect={setEmpty} />
          </PopoverContent>
        </Popover>
      </Example>
      <Example name="With Value">
        <Popover>
          <PopoverTrigger
            render={<Button variant="outline" className="w-44 justify-start font-normal" />}
          >
            {date ? formatDay(date) : "Pick a date"}
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar mode="single" defaultMonth={june(1)} selected={date} onSelect={setDate} />
          </PopoverContent>
        </Popover>
      </Example>
      <Example name="Range">
        <Popover>
          <PopoverTrigger
            render={<Button variant="outline" className="w-60 justify-start font-normal" />}
          >
            <CalendarIcon data-icon="inline-start" />
            {range?.from && range.to
              ? `${formatDay(range.from)} - ${formatDay(range.to)}`
              : "Pick a range"}
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar mode="range" defaultMonth={june(1)} selected={range} onSelect={setRange} />
          </PopoverContent>
        </Popover>
      </Example>
      <Example name="Disabled">
        <Button variant="outline" className="w-44 justify-start font-normal" disabled>
          <CalendarIcon data-icon="inline-start" />
          {formatDay(june(12))}
        </Button>
      </Example>
    </ComponentPage>
  );
}
