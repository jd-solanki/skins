<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import ChartCenterSlotExample from "~/docs/examples/chart/ChartCenterSlotExample.vue";
import ChartDefinitionExample from "~/docs/examples/chart/ChartDefinitionExample.vue";
import ChartFormatExample from "~/docs/examples/chart/ChartFormatExample.vue";
import ChartTooltipSlotExample from "~/docs/examples/chart/ChartTooltipSlotExample.vue";
const demo1 = {
  aspectRatio: 2.77,
  initialWidth: 832,
  data: [
    { month: "January", desktop: 186, mobile: 80 },
    { month: "February", desktop: 305, mobile: 200 },
    { month: "March", desktop: 237, mobile: 120 },
    { month: "April", desktop: 73, mobile: 190 },
    { month: "May", desktop: 209, mobile: 130 },
    { month: "June", desktop: 214, mobile: 140 },
  ],
  index: "month",
  categories: [
    { key: "desktop", label: "Desktop" },
    { key: "mobile", label: "Mobile" },
  ],
};
const demo2 = {
  aspectRatio: 2.77,
  initialWidth: 832,
  type: "donut",
  data: [
    { month: "January", desktop: 186, mobile: 80 },
    { month: "February", desktop: 305, mobile: 200 },
    { month: "March", desktop: 237, mobile: 120 },
    { month: "April", desktop: 73, mobile: 190 },
    { month: "May", desktop: 209, mobile: 130 },
    { month: "June", desktop: 214, mobile: 140 },
  ],
  index: "month",
  categories: [
    { key: "desktop", label: "Desktop" },
    { key: "mobile", label: "Mobile" },
  ],
};
const demo3 = {
  aspectRatio: 2.77,
  initialWidth: 832,
  type: "bar",
  stacked: true,
  data: [
    { month: "January", desktop: 186, mobile: 80 },
    { month: "February", desktop: 305, mobile: 200 },
    { month: "March", desktop: 237, mobile: 120 },
    { month: "April", desktop: 73, mobile: 190 },
    { month: "May", desktop: 209, mobile: 130 },
    { month: "June", desktop: 214, mobile: 140 },
  ],
  index: "month",
  categories: [
    { key: "desktop", label: "Desktop" },
    { key: "mobile", label: "Mobile" },
  ],
};
const demo4 = {
  aspectRatio: 2.77,
  initialWidth: 832,
  type: "line",
  curve: "monotone",
  data: [
    { month: "January", desktop: 186, mobile: 80 },
    { month: "February", desktop: 305, mobile: 200 },
    { month: "March", desktop: 237, mobile: 120 },
    { month: "April", desktop: 73, mobile: 190 },
    { month: "May", desktop: 209, mobile: 130 },
    { month: "June", desktop: 214, mobile: 140 },
  ],
  index: "month",
  categories: [
    { key: "desktop", label: "Desktop" },
    { key: "mobile", label: "Mobile" },
  ],
};
const demo5 = {
  aspectRatio: 2.77,
  initialWidth: 832,
  colors: ["success", "#8b5cf6"],
  data: [
    { month: "January", desktop: 186, mobile: 80 },
    { month: "February", desktop: 305, mobile: 200 },
    { month: "March", desktop: 237, mobile: 120 },
    { month: "April", desktop: 73, mobile: 190 },
    { month: "May", desktop: 209, mobile: 130 },
    { month: "June", desktop: 214, mobile: 140 },
  ],
  index: "month",
  categories: [
    { key: "desktop", label: "Desktop" },
    { key: "mobile", label: "Mobile" },
  ],
};
const demo6 = {
  aspectRatio: 2.77,
  initialWidth: 832,
  points: true,
  data: [
    { month: "January", desktop: 186, mobile: 80 },
    { month: "February", desktop: 305, mobile: 200 },
    { month: "March", desktop: 237, mobile: 120 },
    { month: "April", desktop: 73, mobile: 190 },
    { month: "May", desktop: 209, mobile: 130 },
    { month: "June", desktop: 214, mobile: 140 },
  ],
  index: "month",
  categories: [
    { key: "desktop", label: "Desktop" },
    { key: "mobile", label: "Mobile" },
  ],
};
const demo7 = {
  aspectRatio: 2.77,
  initialWidth: 832,
  grid: false,
  data: [
    { month: "January", desktop: 186, mobile: 80 },
    { month: "February", desktop: 305, mobile: 200 },
    { month: "March", desktop: 237, mobile: 120 },
    { month: "April", desktop: 73, mobile: 190 },
    { month: "May", desktop: 209, mobile: 130 },
    { month: "June", desktop: 214, mobile: 140 },
  ],
  index: "month",
  categories: [
    { key: "desktop", label: "Desktop" },
    { key: "mobile", label: "Mobile" },
  ],
};
const demo8 = {
  aspectRatio: 2.77,
  initialWidth: 832,
  xAxis: false,
  yAxis: false,
  data: [
    { month: "January", desktop: 186, mobile: 80 },
    { month: "February", desktop: 305, mobile: 200 },
    { month: "March", desktop: 237, mobile: 120 },
    { month: "April", desktop: 73, mobile: 190 },
    { month: "May", desktop: 209, mobile: 130 },
    { month: "June", desktop: 214, mobile: 140 },
  ],
  index: "month",
  categories: [
    { key: "desktop", label: "Desktop" },
    { key: "mobile", label: "Mobile" },
  ],
};
const demo9 = {
  aspectRatio: 2.77,
  initialWidth: 832,
  xLabel: "Month",
  yLabel: "Visitors",
  data: [
    { month: "January", desktop: 186, mobile: 80 },
    { month: "February", desktop: 305, mobile: 200 },
    { month: "March", desktop: 237, mobile: 120 },
    { month: "April", desktop: 73, mobile: 190 },
    { month: "May", desktop: 209, mobile: 130 },
    { month: "June", desktop: 214, mobile: 140 },
  ],
  index: "month",
  categories: [
    { key: "desktop", label: "Desktop" },
    { key: "mobile", label: "Mobile" },
  ],
};
const demo10 = {
  aspectRatio: 2.77,
  initialWidth: 832,
  legend: false,
  data: [
    { month: "January", desktop: 186, mobile: 80 },
    { month: "February", desktop: 305, mobile: 200 },
    { month: "March", desktop: 237, mobile: 120 },
    { month: "April", desktop: 73, mobile: 190 },
    { month: "May", desktop: 209, mobile: 130 },
    { month: "June", desktop: 214, mobile: 140 },
  ],
  index: "month",
  categories: [
    { key: "desktop", label: "Desktop" },
    { key: "mobile", label: "Mobile" },
  ],
};
const demo11 = {
  aspectRatio: 2.77,
  initialWidth: 832,
  tooltip: false,
  data: [
    { month: "January", desktop: 186, mobile: 80 },
    { month: "February", desktop: 305, mobile: 200 },
    { month: "March", desktop: 237, mobile: 120 },
    { month: "April", desktop: 73, mobile: 190 },
    { month: "May", desktop: 209, mobile: 130 },
    { month: "June", desktop: 214, mobile: 140 },
  ],
  index: "month",
  categories: [
    { key: "desktop", label: "Desktop" },
    { key: "mobile", label: "Mobile" },
  ],
};
const demo12 = {
  aspectRatio: 2.77,
  initialWidth: 832,
  type: "donut",
  thickness: 12,
  data: [
    { month: "January", desktop: 186, mobile: 80 },
    { month: "February", desktop: 305, mobile: 200 },
    { month: "March", desktop: 237, mobile: 120 },
    { month: "April", desktop: 73, mobile: 190 },
    { month: "May", desktop: 209, mobile: 130 },
    { month: "June", desktop: 214, mobile: 140 },
  ],
  index: "month",
  categories: [
    { key: "desktop", label: "Desktop" },
    { key: "mobile", label: "Mobile" },
  ],
};
const demo13 = {
  height: 200,
  data: [
    { month: "January", desktop: 186, mobile: 80 },
    { month: "February", desktop: 305, mobile: 200 },
    { month: "March", desktop: 237, mobile: 120 },
    { month: "April", desktop: 73, mobile: 190 },
    { month: "May", desktop: 209, mobile: 130 },
    { month: "June", desktop: 214, mobile: 140 },
  ],
  index: "month",
  categories: [
    { key: "desktop", label: "Desktop" },
    { key: "mobile", label: "Mobile" },
  ],
};
</script>
<template>
  <DocsPage slug="chart">
    <DocsSection title="Data">
      <DocsDemo theme="chart" :props="demo1" v-slot="{ props }">
        <UChart v-bind="props"></UChart>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Type">
      <DocsDemo
        theme="chart"
        :props="demo2"
        :controls="[{ key: 'type', label: 'type', items: ['line', 'area', 'bar', 'donut'] }]"
        v-slot="{ props }"
      >
        <UChart v-bind="props"></UChart>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Stacked">
      <DocsDemo
        theme="chart"
        :props="demo3"
        :controls="[
          { key: 'type', label: 'type' },
          { key: 'stacked', label: 'stacked' },
        ]"
        v-slot="{ props }"
      >
        <UChart v-bind="props"></UChart>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Curve">
      <DocsDemo
        theme="chart"
        :props="demo4"
        :controls="[
          { key: 'type', label: 'type' },
          { key: 'curve', label: 'curve', items: ['linear', 'monotone', 'step'] },
        ]"
        v-slot="{ props }"
      >
        <UChart v-bind="props"></UChart>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Colors">
      <DocsDemo theme="chart" :props="demo5" v-slot="{ props }">
        <UChart v-bind="props"></UChart>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Points">
      <DocsDemo
        theme="chart"
        :props="demo6"
        :controls="[{ key: 'points', label: 'points' }]"
        v-slot="{ props }"
      >
        <UChart v-bind="props"></UChart>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Grid">
      <DocsDemo
        theme="chart"
        :props="demo7"
        :controls="[{ key: 'grid', label: 'grid' }]"
        v-slot="{ props }"
      >
        <UChart v-bind="props"></UChart>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Axis">
      <DocsDemo
        theme="chart"
        :props="demo8"
        :controls="[
          { key: 'xAxis', label: 'xAxis' },
          { key: 'yAxis', label: 'yAxis' },
        ]"
        v-slot="{ props }"
      >
        <UChart v-bind="props"></UChart>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Axis labels">
      <DocsDemo
        theme="chart"
        :props="demo9"
        :controls="[
          { key: 'xLabel', label: 'xLabel' },
          { key: 'yLabel', label: 'yLabel' },
        ]"
        v-slot="{ props }"
      >
        <UChart v-bind="props"></UChart>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Legend">
      <DocsDemo
        theme="chart"
        :props="demo10"
        :controls="[{ key: 'legend', label: 'legend' }]"
        v-slot="{ props }"
      >
        <UChart v-bind="props"></UChart>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Tooltip">
      <DocsDemo
        theme="chart"
        :props="demo11"
        :controls="[{ key: 'tooltip', label: 'tooltip', items: [true, false] }]"
        v-slot="{ props }"
      >
        <UChart v-bind="props"></UChart>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Thickness">
      <DocsDemo
        theme="chart"
        :props="demo12"
        :controls="[
          { key: 'type', label: 'type' },
          { key: 'thickness', label: 'thickness' },
        ]"
        v-slot="{ props }"
      >
        <UChart v-bind="props"></UChart>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Size">
      <DocsDemo
        theme="chart"
        :props="demo13"
        :controls="[{ key: 'height', label: 'height' }]"
        v-slot="{ props }"
      >
        <UChart v-bind="props"></UChart>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With formatted values">
      <DocsDemo v-slot="{ props }">
        <ChartFormatExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With a chart definition">
      <DocsDemo v-slot="{ props }">
        <ChartDefinitionExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With center slot">
      <DocsDemo v-slot="{ props }">
        <ChartCenterSlotExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With tooltip slot">
      <DocsDemo v-slot="{ props }">
        <ChartTooltipSlotExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
