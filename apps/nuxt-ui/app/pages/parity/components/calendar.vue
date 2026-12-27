<script setup lang="ts">
import {
  CalendarDate,
  type DateValue,
  isSameMonth,
  isWeekend,
  PersianCalendar,
  toCalendar,
} from "@internationalized/date";

import MonthYearSelects from "~/parity/examples/calendar/MonthYearSelects.vue";

/** The docs show today. A fixed day keeps both apps and every measurement alike. */
const today = new CalendarDate(2025, 6, 12);
const june = (day: number) => new CalendarDate(2025, 6, day);

/** shadcn/ui's plain caption: the name of the month between two buttons. */
const plain = { yearControls: false, viewControl: false, weekdayFormat: "short" } as const;

const demo = shallowRef(today);
const persian = shallowRef(toCalendar(today, new PersianCalendar()));
const persianDigits = new Intl.NumberFormat("fa-IR");

const january = new CalendarDate(2025, 1, 12);
const range = shallowRef({ start: january, end: january.add({ days: 30 }) });

const presetDate = shallowRef(new CalendarDate(2025, 2, 12));
const presetMonth = shallowRef(june(1));
const presets = [
  { label: "Today", value: 0 },
  { label: "Tomorrow", value: 1 },
  { label: "In 3 days", value: 3 },
  { label: "In a week", value: 7 },
  { label: "In 2 weeks", value: 14 },
];
function selectPreset(days: number) {
  presetDate.value = today.add({ days });
  presetMonth.value = presetDate.value;
}

const timeDate = shallowRef(today);
const timeInput =
  "appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none";

const bookedDate = shallowRef(new CalendarDate(2025, 1, 6));
const isBooked = (day: DateValue) =>
  day.compare(january) >= 0 && day.compare(january.add({ days: 14 })) <= 0;

const december = new CalendarDate(2025, 12, 8);
const priceRange = shallowRef({ start: december, end: december.add({ days: 10 }) });
const priceMonth = shallowRef(december);

const weekDate = shallowRef(january);

const date = shallowRef(today);
const dates = shallowRef([june(3), june(12), june(20)]);
const isBeforeTheTenth = (day: DateValue) => day.compare(june(10)) < 0;
</script>

<template>
  <ParityPage slug="calendar">
    <ParityExample name="Demo" docs="calendar-demo">
      <UCalendar v-model="demo" v-bind="plain" class="rounded-lg border">
        <template #heading="{ date: shown, setPlaceholder }">
          <MonthYearSelects :model-value="shown" @update:model-value="setPlaceholder" />
        </template>
        <template #week-day="{ day }">{{ day.slice(0, 2) }}</template>
      </UCalendar>
    </ParityExample>
    <ParityExample name="Persian Calendar" docs="calendar-hijri">
      <UCalendar
        dir="rtl"
        v-model="persian"
        v-bind="plain"
        weekday-format="narrow"
        locale="fa-IR"
        prev-month-icon="i-lucide-chevron-right"
        next-month-icon="i-lucide-chevron-left"
        class="rounded-lg border"
      >
        <template #day="{ day }">{{ persianDigits.format(day.day) }}</template>
      </UCalendar>
    </ParityExample>
    <ParityExample name="Basic" docs="calendar-basic">
      <UCalendar v-bind="plain" :placeholder="today" class="rounded-lg border">
        <template #week-day="{ day }">{{ day.slice(0, 2) }}</template>
      </UCalendar>
    </ParityExample>
    <ParityExample name="Range Calendar" docs="calendar-range">
      <UCalendar
        v-model="range"
        v-bind="plain"
        range
        :number-of-months="2"
        class="rounded-lg border"
      >
        <template #week-day="{ day }">{{ day.slice(0, 2) }}</template>
      </UCalendar>
    </ParityExample>
    <ParityExample name="Month and Year Selector" docs="calendar-caption">
      <UCalendar v-bind="plain" :placeholder="today" class="rounded-lg border">
        <template #heading="{ date: shown, setPlaceholder }">
          <MonthYearSelects :model-value="shown" @update:model-value="setPlaceholder" />
        </template>
        <template #week-day="{ day }">{{ day.slice(0, 2) }}</template>
      </UCalendar>
    </ParityExample>
    <ParityExample name="Presets" docs="calendar-presets">
      <UCard
        class="mx-auto w-fit max-w-[300px] [--card-spacing:--spacing(4)]"
        :ui="{ footer: 'flex flex-wrap gap-2 border-t' }"
      >
        <UCalendar
          v-model="presetDate"
          v-model:placeholder="presetMonth"
          v-bind="plain"
          fixed-weeks
          class="p-0 [--cell-size:--spacing(9.5)]"
        >
          <template #week-day="{ day }">{{ day.slice(0, 2) }}</template>
        </UCalendar>
        <template #footer>
          <UButton
            v-for="preset in presets"
            :key="preset.value"
            color="neutral"
            variant="outline"
            size="sm"
            class="flex-1"
            :label="preset.label"
            @click="selectPreset(preset.value)"
          />
        </template>
      </UCard>
    </ParityExample>
    <ParityExample name="Date and Time Picker" docs="calendar-time">
      <UCard
        class="mx-auto w-fit [--card-spacing:--spacing(4)]"
        :ui="{ footer: 'border-t bg-card' }"
      >
        <UCalendar v-model="timeDate" v-bind="plain" class="p-0">
          <template #week-day="{ day }">{{ day.slice(0, 2) }}</template>
        </UCalendar>
        <template #footer>
          <div class="flex w-full flex-col gap-6">
            <UFormField label="Start Time">
              <UInput
                type="time"
                step="1"
                default-value="10:30:00"
                icon="i-lucide-clock-2"
                :ui="{ base: timeInput }"
              />
            </UFormField>
            <UFormField label="End Time">
              <UInput
                type="time"
                step="1"
                default-value="12:30:00"
                icon="i-lucide-clock-2"
                :ui="{ base: timeInput }"
              />
            </UFormField>
          </div>
        </template>
      </UCard>
    </ParityExample>
    <ParityExample name="Booked dates" docs="calendar-booked-dates">
      <UCard class="mx-auto w-fit p-0" :ui="{ body: 'p-0 sm:p-0' }">
        <UCalendar v-model="bookedDate" v-bind="plain" :is-date-unavailable="isBooked">
          <template #week-day="{ day }">{{ day.slice(0, 2) }}</template>
        </UCalendar>
      </UCard>
    </ParityExample>
    <ParityExample name="Custom Cell Size" docs="calendar-custom-days">
      <UCard class="mx-auto w-fit p-0" :ui="{ body: 'p-0 sm:p-0' }">
        <UCalendar
          v-model="priceRange"
          v-model:placeholder="priceMonth"
          v-bind="plain"
          range
          class="[--cell-size:--spacing(10)] md:[--cell-size:--spacing(12)]"
        >
          <template #heading="{ date: shown, setPlaceholder }">
            <MonthYearSelects
              :model-value="shown"
              month-format="long"
              @update:model-value="setPlaceholder"
            />
          </template>
          <template #week-day="{ day }">{{ day.slice(0, 2) }}</template>
          <template #day="{ day }">
            {{ day.day }}
            <span v-if="isSameMonth(day, priceMonth)">
              {{ isWeekend(day, "en-US") ? "$120" : "$100" }}
            </span>
          </template>
        </UCalendar>
      </UCard>
    </ParityExample>
    <ParityExample name="Week Numbers" docs="calendar-week-numbers">
      <UCard class="mx-auto w-fit p-0" :ui="{ body: 'p-0 sm:p-0' }">
        <UCalendar v-model="weekDate" v-bind="plain" week-numbers>
          <template #week-day="{ day }">{{ day.slice(0, 2) }}</template>
        </UCalendar>
      </UCard>
    </ParityExample>
    <ParityExample name="Multiple">
      <UCalendar v-model="dates" v-bind="plain" multiple class="rounded-lg border">
        <template #week-day="{ day }">{{ day.slice(0, 2) }}</template>
      </UCalendar>
    </ParityExample>
    <ParityExample name="Disabled Dates">
      <UCalendar
        v-model="date"
        v-bind="plain"
        :is-date-disabled="isBeforeTheTenth"
        class="rounded-lg border"
      >
        <template #week-day="{ day }">{{ day.slice(0, 2) }}</template>
      </UCalendar>
    </ParityExample>
    <ParityExample name="Large Cells">
      <UCalendar v-model="date" v-bind="plain" size="xl" class="rounded-lg border">
        <template #week-day="{ day }">{{ day.slice(0, 2) }}</template>
      </UCalendar>
    </ParityExample>
    <ParityExample
      name="Month and Year Views"
      no-counterpart="shadcn/ui's Calendar cannot switch to a grid of months or years, and has no buttons that move by a year."
    >
      <UCalendar v-model="date" class="rounded-lg border" />
    </ParityExample>
  </ParityPage>
</template>
