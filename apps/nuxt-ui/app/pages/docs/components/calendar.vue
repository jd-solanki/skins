<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import CalendarDatePickerExample from "~/docs/examples/calendar/CalendarDatePickerExample.vue";
import CalendarDateRangePickerExample from "~/docs/examples/calendar/CalendarDateRangePickerExample.vue";
import CalendarDisabledDatesExample from "~/docs/examples/calendar/CalendarDisabledDatesExample.vue";
import CalendarEventsExample from "~/docs/examples/calendar/CalendarEventsExample.vue";
import CalendarExternalControlsExample from "~/docs/examples/calendar/CalendarExternalControlsExample.vue";
import CalendarMinMaxDatesExample from "~/docs/examples/calendar/CalendarMinMaxDatesExample.vue";
import CalendarOtherSystemExample from "~/docs/examples/calendar/CalendarOtherSystemExample.vue";
import CalendarTodayExample from "~/docs/examples/calendar/CalendarTodayExample.vue";
import CalendarUnavailableDatesExample from "~/docs/examples/calendar/CalendarUnavailableDatesExample.vue";
import { CalendarDate } from "@internationalized/date";
const demo1 = { modelValue: new CalendarDate(2022, 2, 3) };
const demo2 = { defaultValue: new CalendarDate(2022, 2, 6) };
const demo3 = { type: "month", modelValue: new CalendarDate(2022, 2, 1) };
const demo4 = { type: "year", modelValue: new CalendarDate(2022, 1, 1) };
const demo5 = {
  multiple: true,
  modelValue: [
    new CalendarDate(2022, 2, 4),
    new CalendarDate(2022, 2, 6),
    new CalendarDate(2022, 2, 8),
  ],
};
const demo6 = {
  range: true,
  modelValue: { start: new CalendarDate(2022, 2, 3), end: new CalendarDate(2022, 2, 20) },
};
const demo7 = {
  type: "month",
  range: true,
  modelValue: { start: new CalendarDate(2022, 2, 1), end: new CalendarDate(2022, 6, 1) },
};
const demo8 = { numberOfMonths: 3 };
const demo9 = { monthControls: false };
const demo10 = {
  prevMonth: { color: "primary", variant: "soft" },
  nextMonth: { color: "primary", variant: "soft" },
};
const demo11 = { yearControls: false };
const demo12 = {
  prevYear: { color: "primary", variant: "soft" },
  nextYear: { color: "primary", variant: "soft" },
};
const demo13 = { viewControl: false };
const demo14 = { viewControl: { color: "primary", variant: "soft" } };
const demo15 = { type: "year", yearsPerPage: 20 };
const demo16 = { fixedWeeks: false };
const demo17 = { weekNumbers: true, fixedWeeks: true };
const demo18 = {
  color: "neutral",
  range: true,
  defaultValue: { start: new CalendarDate(2022, 2, 3), end: new CalendarDate(2022, 2, 20) },
};
const demo19 = {
  variant: "subtle",
  range: true,
  defaultValue: { start: new CalendarDate(2022, 2, 3), end: new CalendarDate(2022, 2, 20) },
};
const demo20 = { size: "xl" };
const demo21 = { disabled: true };
</script>
<template>
  <DocsPage slug="calendar">
    <DocsSection title="Usage">
      <DocsDemo theme="calendar" :props="demo1" v-slot="{ props }">
        <UCalendar v-bind="props"></UCalendar>
      </DocsDemo>
      <DocsDemo theme="calendar" :props="demo2" v-slot="{ props }">
        <UCalendar v-bind="props"></UCalendar>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Type">
      <DocsDemo theme="calendar" :props="demo3" v-slot="{ props }">
        <UCalendar v-bind="props"></UCalendar>
      </DocsDemo>
      <DocsDemo theme="calendar" :props="demo4" v-slot="{ props }">
        <UCalendar v-bind="props"></UCalendar>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Multiple">
      <DocsDemo theme="calendar" :props="demo5" v-slot="{ props }">
        <UCalendar v-bind="props"></UCalendar>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Range">
      <DocsDemo theme="calendar" :props="demo6" v-slot="{ props }">
        <UCalendar v-bind="props"></UCalendar>
      </DocsDemo>
      <DocsDemo theme="calendar" :props="demo7" v-slot="{ props }">
        <UCalendar v-bind="props"></UCalendar>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Number Of Months">
      <DocsDemo
        theme="calendar"
        :props="demo8"
        :controls="[{ key: 'numberOfMonths', label: 'numberOfMonths' }]"
        v-slot="{ props }"
      >
        <UCalendar v-bind="props"></UCalendar>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Month Controls">
      <DocsDemo
        theme="calendar"
        :props="demo9"
        :controls="[{ key: 'monthControls', label: 'monthControls' }]"
        v-slot="{ props }"
      >
        <UCalendar v-bind="props"></UCalendar>
      </DocsDemo>
      <DocsDemo theme="calendar" :props="demo10" v-slot="{ props }">
        <UCalendar v-bind="props"></UCalendar>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Year Controls">
      <DocsDemo
        theme="calendar"
        :props="demo11"
        :controls="[{ key: 'yearControls', label: 'yearControls' }]"
        v-slot="{ props }"
      >
        <UCalendar v-bind="props"></UCalendar>
      </DocsDemo>
      <DocsDemo theme="calendar" :props="demo12" v-slot="{ props }">
        <UCalendar v-bind="props"></UCalendar>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="View Control">
      <DocsDemo
        theme="calendar"
        :props="demo13"
        :controls="[{ key: 'viewControl', label: 'viewControl', items: [true, false] }]"
        v-slot="{ props }"
      >
        <UCalendar v-bind="props"></UCalendar>
      </DocsDemo>
      <DocsDemo theme="calendar" :props="demo14" v-slot="{ props }">
        <UCalendar v-bind="props"></UCalendar>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Years Per Page">
      <DocsDemo
        theme="calendar"
        :props="demo15"
        :controls="[{ key: 'yearsPerPage', label: 'yearsPerPage' }]"
        v-slot="{ props }"
      >
        <UCalendar v-bind="props"></UCalendar>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Fixed Weeks">
      <DocsDemo
        theme="calendar"
        :props="demo16"
        :controls="[{ key: 'fixedWeeks', label: 'fixedWeeks' }]"
        v-slot="{ props }"
      >
        <UCalendar v-bind="props"></UCalendar>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Week Numbers">
      <DocsDemo
        theme="calendar"
        :props="demo17"
        :controls="[
          { key: 'weekNumbers', label: 'weekNumbers' },
          { key: 'fixedWeeks', label: 'fixedWeeks' },
        ]"
        v-slot="{ props }"
      >
        <UCalendar v-bind="props"></UCalendar>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Color">
      <DocsDemo
        theme="calendar"
        :props="demo18"
        :controls="[{ key: 'color', label: 'color' }]"
        v-slot="{ props }"
      >
        <UCalendar v-bind="props"></UCalendar>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Variant">
      <DocsDemo
        theme="calendar"
        :props="demo19"
        :controls="[{ key: 'variant', label: 'variant' }]"
        v-slot="{ props }"
      >
        <UCalendar v-bind="props"></UCalendar>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Size">
      <DocsDemo
        theme="calendar"
        :props="demo20"
        :controls="[{ key: 'size', label: 'size' }]"
        v-slot="{ props }"
      >
        <UCalendar v-bind="props"></UCalendar>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Disabled">
      <DocsDemo
        theme="calendar"
        :props="demo21"
        :controls="[{ key: 'disabled', label: 'disabled' }]"
        v-slot="{ props }"
      >
        <UCalendar v-bind="props"></UCalendar>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With chip events">
      <DocsDemo v-slot="{ props }">
        <CalendarEventsExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With disabled dates">
      <DocsDemo v-slot="{ props }">
        <CalendarDisabledDatesExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With unavailable dates">
      <DocsDemo v-slot="{ props }">
        <CalendarUnavailableDatesExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With min/max dates">
      <DocsDemo v-slot="{ props }">
        <CalendarMinMaxDatesExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With other calendar systems">
      <DocsDemo v-slot="{ props }">
        <CalendarOtherSystemExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With external controls">
      <DocsDemo v-slot="{ props }">
        <CalendarExternalControlsExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With today's date">
      <DocsDemo v-slot="{ props }">
        <CalendarTodayExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="As a date picker">
      <DocsDemo v-slot="{ props }">
        <CalendarDatePickerExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="As a date range picker">
      <DocsDemo v-slot="{ props }">
        <CalendarDateRangePickerExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
