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
</script>

<template>
  <ComponentPage slug="chart">
    <Example name="Bar">
      <UChart
        type="bar"
        index="month"
        :data="visitors"
        :categories="[desktop, mobile]"
        :y-axis="false"
        :legend="false"
        class="w-full max-w-md"
      />
    </Example>
    <Example name="No Grid Or Axis">
      <UChart
        type="bar"
        index="month"
        :data="visitors"
        :categories="[desktop, mobile]"
        :x-axis="false"
        :y-axis="false"
        :grid="false"
        :legend="false"
        class="w-full max-w-md"
      />
    </Example>
    <Example name="Y Axis">
      <UChart
        type="bar"
        index="month"
        :data="visitors"
        :categories="[desktop]"
        class="w-full max-w-md"
      />
    </Example>
    <Example name="Legend">
      <UChart
        type="bar"
        index="month"
        :data="visitors"
        :categories="[desktop, mobile]"
        :y-axis="false"
        legend
        class="w-full max-w-md"
      />
    </Example>
    <Example name="Legend On Top">
      <UChart
        type="bar"
        index="month"
        :data="visitors"
        :categories="[desktop, mobile]"
        :y-axis="false"
        legend
        class="w-full max-w-md"
      />
    </Example>
    <Example name="Line">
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
    </Example>
    <Example name="Stacked Area">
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
    </Example>
    <Example name="Donut">
      <UChart
        type="donut"
        index="browser"
        :data="browsers"
        :categories="['visitors']"
        :aspect-ratio="1"
        :legend="false"
        class="w-full max-w-60"
      />
    </Example>
    <Example
      name="Radar"
      no-counterpart="Nuxt UI's Chart has four types: line, area, bar and donut. Radar, radial and horizontal bar charts need a TanStack Charts definition written by hand."
    />
    <Example
      name="Tooltip Indicators"
      no-counterpart="shadcn/ui's tooltip marks a series with a dot, a line or a dashed line. Nuxt UI's tooltip has only the dot."
    />
  </ComponentPage>
</template>
