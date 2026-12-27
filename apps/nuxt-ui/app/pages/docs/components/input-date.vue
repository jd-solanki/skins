<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import InputDateDatePickerExample from "~/docs/examples/input-date/InputDateDatePickerExample.vue";
import InputDateDateRangePickerExample from "~/docs/examples/input-date/InputDateDateRangePickerExample.vue";
import InputDateMinMaxDatesExample from "~/docs/examples/input-date/InputDateMinMaxDatesExample.vue";
import InputDateUnavailableDatesExample from "~/docs/examples/input-date/InputDateUnavailableDatesExample.vue";
import { CalendarDate } from "@internationalized/date";
const demo1 = { modelValue: new CalendarDate(2022, 2, 3) };
const demo2 = { defaultValue: new CalendarDate(2022, 2, 6) };
const demo3 = {
  range: true,
  modelValue: { start: new CalendarDate(2022, 2, 3), end: new CalendarDate(2022, 2, 20) },
};
const demo4 = { color: "neutral", highlight: true };
const demo5 = { variant: "subtle" };
const demo6 = { size: "xl" };
const demo7 = { icon: "i-lucide-calendar" };
const demo8 = { range: true, separatorIcon: "i-lucide-arrow-right" };
const demo9 = {
  avatar: { src: "https://github.com/vuejs.png", loading: "lazy" },
  size: "md",
  variant: "outline",
};
const demo10 = { disabled: true };
</script>
<template>
  <DocsPage slug="input-date">
    <DocsSection title="Usage">
      <DocsDemo theme="inputDate" :props="demo1" v-slot="{ props }">
        <UInputDate v-bind="props"></UInputDate>
      </DocsDemo>
      <DocsDemo theme="inputDate" :props="demo2" v-slot="{ props }">
        <UInputDate v-bind="props"></UInputDate>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Range">
      <DocsDemo theme="inputDate" :props="demo3" v-slot="{ props }">
        <UInputDate v-bind="props"></UInputDate>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Color">
      <DocsDemo
        theme="inputDate"
        :props="demo4"
        :controls="[
          { key: 'color', label: 'color' },
          { key: 'highlight', label: 'highlight' },
        ]"
        v-slot="{ props }"
      >
        <UInputDate v-bind="props"></UInputDate>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Variant">
      <DocsDemo
        theme="inputDate"
        :props="demo5"
        :controls="[{ key: 'variant', label: 'variant' }]"
        v-slot="{ props }"
      >
        <UInputDate v-bind="props"></UInputDate>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Size">
      <DocsDemo
        theme="inputDate"
        :props="demo6"
        :controls="[{ key: 'size', label: 'size' }]"
        v-slot="{ props }"
      >
        <UInputDate v-bind="props"></UInputDate>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Icon">
      <DocsDemo
        theme="inputDate"
        :props="demo7"
        :controls="[{ key: 'icon', label: 'icon' }]"
        v-slot="{ props }"
      >
        <UInputDate v-bind="props"></UInputDate>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Separator Icon">
      <DocsDemo
        theme="inputDate"
        :props="demo8"
        :controls="[{ key: 'separatorIcon', label: 'separatorIcon' }]"
        v-slot="{ props }"
      >
        <UInputDate v-bind="props"></UInputDate>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Avatar">
      <DocsDemo
        theme="inputDate"
        :props="demo9"
        :controls="[
          { key: 'avatar.src', label: 'avatar.src' },
          { key: 'size', label: 'size' },
          { key: 'variant', label: 'variant' },
        ]"
        v-slot="{ props }"
      >
        <UInputDate v-bind="props"></UInputDate>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Disabled">
      <DocsDemo
        theme="inputDate"
        :props="demo10"
        :controls="[{ key: 'disabled', label: 'disabled' }]"
        v-slot="{ props }"
      >
        <UInputDate v-bind="props"></UInputDate>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With unavailable dates">
      <DocsDemo v-slot="{ props }">
        <InputDateUnavailableDatesExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With min/max dates">
      <DocsDemo v-slot="{ props }">
        <InputDateMinMaxDatesExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="As a date picker">
      <DocsDemo v-slot="{ props }">
        <InputDateDatePickerExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="As a date range picker">
      <DocsDemo v-slot="{ props }">
        <InputDateDateRangePickerExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
