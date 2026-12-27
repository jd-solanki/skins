<script setup lang="ts">
import { useMediaQuery } from "~/parity/examples/drawer/useMediaQuery";

import visitors from "./visitors.json";

const ranges = [
  { label: "Last 3 months", value: "90d", days: 90 },
  { label: "Last 30 days", value: "30d", days: 30 },
  { label: "Last 7 days", value: "7d", days: 7 },
];
const lastDay = Date.parse("2024-06-30");
const dayInMs = 24 * 60 * 60 * 1000;
const dayFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

const timeRange = ref("90d");
const isMobile = useMediaQuery("(max-width: 767px)");
watch(isMobile, (mobile) => {
  if (mobile) timeRange.value = "7d";
});

const shownVisitors = computed(() => {
  const { days } = ranges.find(({ value }) => value === timeRange.value)!;
  return visitors
    .filter(({ date }) => Date.parse(date) >= lastDay - days * dayInMs)
    .map((day) => ({ ...day, date: dayFormat.format(new Date(day.date)) }));
});

/** Pressing the chosen range again would leave none, which shows them all. */
function chooseRange(value: unknown) {
  timeRange.value = typeof value === "string" ? value : "90d";
}
</script>

<template>
  <UCard
    class="@container/card"
    :ui="{ header: 'grid-cols-[1fr_auto]', body: 'px-2 pt-4 sm:px-6 sm:pt-6' }"
  >
    <template #header>
      <div class="text-base font-medium">Total Visitors</div>
      <div class="text-sm text-muted-foreground">
        <span class="hidden @[540px]/card:block">Total for the last 3 months</span>
        <span class="@[540px]/card:hidden">Last 3 months</span>
      </div>
      <div class="col-start-2 row-span-2 row-start-1 self-start justify-self-end">
        <UToggleGroup
          :model-value="timeRange"
          variant="outline"
          :items="ranges"
          class="hidden @[767px]/card:flex"
          :ui="{ item: 'px-4!' }"
          @update:model-value="chooseRange"
        />
        <USelect
          v-model="timeRange"
          size="sm"
          :items="ranges"
          aria-label="Select a value"
          class="flex w-40 @[767px]/card:hidden"
          :ui="{ value: 'block truncate', content: 'rounded-xl', item: 'rounded-lg' }"
        />
      </div>
    </template>
    <UChart
      type="area"
      stacked
      curve="monotone"
      index="date"
      :data="shownVisitors"
      :categories="[
        { key: 'mobile', label: 'Mobile', color: 'primary' },
        { key: 'desktop', label: 'Desktop', color: 'primary' },
      ]"
      :y-axis="false"
      :legend="false"
      :height="250"
      class="w-full"
      :ui="{
        base: '[&_linearGradient:first-child_stop:first-child]:[stop-opacity:0.8] [&_stop:first-child]:[stop-opacity:1] [&_stop:last-child]:[stop-opacity:0.1]',
      }"
    />
  </UCard>
</template>
