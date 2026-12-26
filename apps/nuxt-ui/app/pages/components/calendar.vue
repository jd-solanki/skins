<script setup lang="ts">
import { CalendarDate, type DateValue } from "@internationalized/date";

const june = (day: number) => new CalendarDate(2025, 6, day);

const date = shallowRef(june(12));
const dates = shallowRef([june(3), june(12), june(20)]);
const range = shallowRef({ start: june(10), end: june(20) });
const longRange = shallowRef({ start: june(12), end: new CalendarDate(2025, 7, 12) });

const isBeforeTheTenth = (day: DateValue) => day.compare(june(10)) < 0;
const isBooked = (day: DateValue) => day.compare(june(16)) >= 0 && day.compare(june(18)) <= 0;
</script>

<template>
  <ComponentPage slug="calendar">
    <Example name="Default">
      <UCalendar
        v-model="date"
        :year-controls="false"
        :view-control="false"
        weekday-format="short"
        class="rounded-lg border"
      >
        <template #week-day="{ day }">{{ day.slice(0, 2) }}</template>
      </UCalendar>
    </Example>
    <Example name="Multiple">
      <UCalendar
        v-model="dates"
        multiple
        :year-controls="false"
        :view-control="false"
        weekday-format="short"
        class="rounded-lg border"
      >
        <template #week-day="{ day }">{{ day.slice(0, 2) }}</template>
      </UCalendar>
    </Example>
    <Example name="Range">
      <UCalendar
        v-model="range"
        range
        :year-controls="false"
        :view-control="false"
        weekday-format="short"
        class="rounded-lg border"
      >
        <template #week-day="{ day }">{{ day.slice(0, 2) }}</template>
      </UCalendar>
    </Example>
    <Example name="Two Months">
      <UCalendar
        v-model="longRange"
        range
        :number-of-months="2"
        :year-controls="false"
        :view-control="false"
        weekday-format="short"
        class="rounded-lg border"
      >
        <template #week-day="{ day }">{{ day.slice(0, 2) }}</template>
      </UCalendar>
    </Example>
    <Example name="Disabled Dates">
      <UCalendar
        v-model="date"
        :is-date-disabled="isBeforeTheTenth"
        :year-controls="false"
        :view-control="false"
        weekday-format="short"
        class="rounded-lg border"
      >
        <template #week-day="{ day }">{{ day.slice(0, 2) }}</template>
      </UCalendar>
    </Example>
    <Example name="Booked Dates">
      <UCalendar
        v-model="date"
        :is-date-unavailable="isBooked"
        :year-controls="false"
        :view-control="false"
        weekday-format="short"
        class="rounded-lg border"
      >
        <template #week-day="{ day }">{{ day.slice(0, 2) }}</template>
      </UCalendar>
    </Example>
    <Example name="Week Numbers">
      <UCalendar
        v-model="date"
        week-numbers
        :year-controls="false"
        :view-control="false"
        weekday-format="short"
        class="rounded-lg border"
      >
        <template #week-day="{ day }">{{ day.slice(0, 2) }}</template>
      </UCalendar>
    </Example>
    <Example name="Large Cells">
      <UCalendar
        v-model="date"
        size="xl"
        :year-controls="false"
        :view-control="false"
        weekday-format="short"
        class="rounded-lg border"
      >
        <template #week-day="{ day }">{{ day.slice(0, 2) }}</template>
      </UCalendar>
    </Example>
    <Example
      name="Month and Year Dropdowns"
      no-counterpart="Nuxt UI's Calendar has no dropdowns. Its heading is a button that switches to a grid of months, then of years."
    >
      <UCalendar v-model="date" class="rounded-lg border" />
    </Example>
  </ComponentPage>
</template>
