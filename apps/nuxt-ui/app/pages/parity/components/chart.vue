<script setup lang="ts">
const visitors = [
  { month: "Jan", desktop: 186, mobile: 80 },
  { month: "Feb", desktop: 305, mobile: 200 },
  { month: "Mar", desktop: 237, mobile: 120 },
  { month: "Apr", desktop: 73, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "Jun", desktop: 214, mobile: 140 },
];

const browsers = [
  { browser: "Chrome", visitors: 275 },
  { browser: "Safari", visitors: 200 },
  { browser: "Firefox", visitors: 187 },
  { browser: "Edge", visitors: 173 },
  { browser: "Other", visitors: 90 },
];

const desktop = { key: "desktop", label: "Desktop" } as const;
const mobile = { key: "mobile", label: "Mobile" } as const;

// The colours the docs set in their chart config.
const blueDesktop = { ...desktop, color: "#2563eb" };
const blueMobile = { ...mobile, color: "#60a5fa" };

const dayFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});
const dailyVisitors = [
  { date: "2024-04-01", desktop: 222, mobile: 150 },
  { date: "2024-04-02", desktop: 97, mobile: 180 },
  { date: "2024-04-03", desktop: 167, mobile: 120 },
  { date: "2024-04-04", desktop: 242, mobile: 260 },
  { date: "2024-04-05", desktop: 373, mobile: 290 },
  { date: "2024-04-06", desktop: 301, mobile: 340 },
  { date: "2024-04-07", desktop: 245, mobile: 180 },
  { date: "2024-04-08", desktop: 409, mobile: 320 },
  { date: "2024-04-09", desktop: 59, mobile: 110 },
  { date: "2024-04-10", desktop: 261, mobile: 190 },
  { date: "2024-04-11", desktop: 327, mobile: 350 },
  { date: "2024-04-12", desktop: 292, mobile: 210 },
  { date: "2024-04-13", desktop: 342, mobile: 380 },
  { date: "2024-04-14", desktop: 137, mobile: 220 },
  { date: "2024-04-15", desktop: 120, mobile: 170 },
  { date: "2024-04-16", desktop: 138, mobile: 190 },
  { date: "2024-04-17", desktop: 446, mobile: 360 },
  { date: "2024-04-18", desktop: 364, mobile: 410 },
  { date: "2024-04-19", desktop: 243, mobile: 180 },
  { date: "2024-04-20", desktop: 89, mobile: 150 },
  { date: "2024-04-21", desktop: 137, mobile: 200 },
  { date: "2024-04-22", desktop: 224, mobile: 170 },
  { date: "2024-04-23", desktop: 138, mobile: 230 },
  { date: "2024-04-24", desktop: 387, mobile: 290 },
  { date: "2024-04-25", desktop: 215, mobile: 250 },
  { date: "2024-04-26", desktop: 75, mobile: 130 },
  { date: "2024-04-27", desktop: 383, mobile: 420 },
  { date: "2024-04-28", desktop: 122, mobile: 180 },
  { date: "2024-04-29", desktop: 315, mobile: 240 },
  { date: "2024-04-30", desktop: 454, mobile: 380 },
].map((day) => ({ ...day, date: dayFormat.format(new Date(day.date)) }));
const totals = [
  { ...desktop, color: "var(--chart-2)" },
  { ...mobile, color: "var(--chart-1)" },
].map((device) => ({
  ...device,
  total: dailyVisitors.reduce((sum, day) => sum + day[device.key], 0).toLocaleString("en-US"),
}));
const activeKey = ref<"desktop" | "mobile">("desktop");
const activeCategories = computed(() =>
  totals
    .filter(({ key }) => key === activeKey.value)
    .map(({ key, color }) => ({ key, color, label: "Page Views" })),
);
</script>

<template>
  <ParityPage slug="chart">
    <ParityExample name="Demo" docs="chart-demo">
      <UCard
        :ui="{
          root: 'py-0 pb-4',
          header: 'flex flex-col items-stretch border-b p-0! sm:flex-row',
          body: 'px-2 sm:p-6',
        }"
      >
        <template #header>
          <div class="flex flex-1 flex-col justify-center gap-1 px-6 pt-4 pb-3 sm:py-0!">
            <div class="text-base font-medium">Bar Chart - Interactive</div>
            <div class="text-sm text-muted-foreground">
              Showing total visitors for the last 3 months
            </div>
          </div>
          <div class="flex">
            <button
              v-for="{ key, label, total } in totals"
              :key="key"
              :data-active="activeKey === key"
              class="relative z-30 flex flex-1 flex-col justify-center gap-1 border-t px-6 py-4 text-left even:border-l data-[active=true]:bg-muted/50 sm:border-t-0 sm:border-l sm:px-8 sm:py-6"
              @click="activeKey = key"
            >
              <span class="text-xs text-muted-foreground">{{ label }}</span>
              <span class="text-lg leading-none font-bold sm:text-3xl">{{ total }}</span>
            </button>
          </div>
        </template>
        <UChart
          type="bar"
          index="date"
          :data="dailyVisitors"
          :categories="activeCategories"
          :y-axis="false"
          :height="250"
          :ui="{ tooltip: 'w-[150px]' }"
        />
      </UCard>
    </ParityExample>
    <ParityExample name="Your First Chart" docs="chart-example">
      <UChart
        type="bar"
        index="month"
        :data="visitors"
        :categories="[blueDesktop, blueMobile]"
        :x-axis="false"
        :y-axis="false"
        :grid="false"
        :legend="false"
        :tooltip="false"
        class="min-h-[200px] w-full"
      />
    </ParityExample>
    <ParityExample name="Add a Grid" docs="chart-example-grid">
      <UChart
        type="bar"
        index="month"
        :data="visitors"
        :categories="[blueDesktop, blueMobile]"
        :x-axis="false"
        :y-axis="false"
        :legend="false"
        :tooltip="false"
        class="min-h-[200px] w-full"
      />
    </ParityExample>
    <ParityExample name="Add an Axis" docs="chart-example-axis">
      <UChart
        type="bar"
        index="month"
        :data="visitors"
        :categories="[blueDesktop, blueMobile]"
        :y-axis="false"
        :legend="false"
        :tooltip="false"
        class="min-h-[200px] w-full"
      />
    </ParityExample>
    <ParityExample name="Add Tooltip" docs="chart-example-tooltip">
      <UChart
        type="bar"
        index="month"
        :data="visitors"
        :categories="[blueDesktop, blueMobile]"
        :y-axis="false"
        :legend="false"
        class="min-h-[200px] w-full"
      />
    </ParityExample>
    <ParityExample name="Add Legend" docs="chart-example-legend">
      <UChart
        type="bar"
        index="month"
        :data="visitors"
        :categories="[blueDesktop, blueMobile]"
        :y-axis="false"
        legend
        class="min-h-[200px] w-full"
      />
    </ParityExample>
    <ParityExample
      name="Tooltip"
      docs="chart-tooltip"
      no-counterpart="The docs draw this picture by hand, with no chart component behind it. It shows a series marked with a dot, a line or a dashed line, and Nuxt UI's tooltip has only the dot."
    />
    <ParityExample name="Y Axis">
      <UChart
        type="bar"
        index="month"
        :data="visitors"
        :categories="[desktop]"
        class="w-full max-w-md"
      />
    </ParityExample>
    <ParityExample name="Legend On Top">
      <UChart
        type="bar"
        index="month"
        :data="visitors"
        :categories="[desktop, mobile]"
        :y-axis="false"
        legend
        class="w-full max-w-md"
      />
    </ParityExample>
    <ParityExample name="Line">
      <UChart
        type="line"
        curve="monotone"
        index="month"
        :data="visitors"
        :categories="[desktop, mobile]"
        :y-axis="false"
        :legend="false"
        class="w-full max-w-md"
      />
    </ParityExample>
    <ParityExample name="Stacked Area">
      <UChart
        type="area"
        stacked
        curve="monotone"
        index="month"
        :data="visitors"
        :categories="[desktop, mobile]"
        :y-axis="false"
        :legend="false"
        class="w-full max-w-md"
      />
    </ParityExample>
    <ParityExample name="Donut">
      <UChart
        type="donut"
        index="browser"
        :data="browsers"
        :categories="['visitors']"
        :aspect-ratio="1"
        :legend="false"
        class="w-full max-w-60"
      />
    </ParityExample>
    <ParityExample
      name="Radar"
      no-counterpart="Nuxt UI's Chart has four types: line, area, bar and donut. Radar, radial and horizontal bar charts need a TanStack Charts definition written by hand."
    />
  </ParityPage>
</template>
