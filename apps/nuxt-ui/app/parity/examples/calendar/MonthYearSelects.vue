<script setup lang="ts">
import {
  CalendarDate,
  DateFormatter,
  type DateValue,
  getLocalTimeZone,
  today,
} from "@internationalized/date";

const { monthFormat = "short" } = defineProps<{ monthFormat?: "short" | "long" }>();

/** A day of the month on show. */
const shown = defineModel<DateValue>({ required: true });

const months = computed(() => {
  const formatter = new DateFormatter("en-US", { month: monthFormat, timeZone: "UTC" });
  return Array.from({ length: 12 }, (_, index) => ({
    label: formatter.format(new CalendarDate(2025, index + 1, 1).toDate("UTC")),
    value: index + 1,
  }));
});

const thisYear = today(getLocalTimeZone()).year;
const years = Array.from({ length: 101 }, (_, index) => thisYear - 100 + index);
</script>

<template>
  <USelect
    variant="none"
    :items="months"
    :model-value="shown.month"
    aria-label="Month"
    @update:model-value="(month) => (shown = shown.set({ month }))"
  />
  <USelect
    variant="none"
    :items="years"
    :model-value="shown.year"
    aria-label="Year"
    @update:model-value="(year) => (shown = shown.set({ year }))"
  />
</template>
