<script setup lang="ts">
import { useMediaQuery } from "~/parity/examples/drawer/useMediaQuery";

import type { Section } from "./section";

const { item } = defineProps<{ item: Section }>();

const visitors = [
  { month: "January", desktop: 186, mobile: 80 },
  { month: "February", desktop: 305, mobile: 200 },
  { month: "March", desktop: 237, mobile: 120 },
  { month: "April", desktop: 73, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "June", desktop: 214, mobile: 140 },
];
const types = [
  "Table of Contents",
  "Executive Summary",
  "Technical Approach",
  "Design",
  "Capabilities",
  "Focus Documents",
  "Narrative",
  "Cover Page",
];
const statuses = ["Done", "In Progress", "Not Started"];
const reviewers = ["Eddie Lake", "Jamik Tashpulatov", "Emily Whalen"];

const open = ref(false);
const isMobile = useMediaQuery("(max-width: 767px)");
</script>

<template>
  <UDrawer
    v-model:open="open"
    :direction="isMobile ? 'bottom' : 'right'"
    :handle="false"
    :title="item.header"
    description="Showing total visitors for the last 6 months"
    :ui="{ wrapper: 'gap-1', body: 'flex flex-col gap-4 px-4 py-0 text-sm' }"
  >
    <UButton variant="link" :label="item.header" class="w-fit px-0 text-left text-foreground" />

    <template #body>
      <template v-if="!isMobile">
        <UChart
          type="area"
          stacked
          curve="monotone"
          index="month"
          :data="visitors"
          :categories="[
            { key: 'mobile', label: 'Mobile', color: 'primary' },
            { key: 'desktop', label: 'Desktop', color: 'primary' },
          ]"
          :x-axis="false"
          :y-axis="false"
          :legend="false"
          :ui="{ base: '[&_linearGradient:first-child_stop]:[stop-opacity:0.6]' }"
        />
        <USeparator />
        <div class="grid gap-2">
          <div class="flex gap-2 leading-none font-medium">
            Trending up by 5.2% this month <UIcon name="i-lucide-trending-up" class="size-4" />
          </div>
          <div class="text-muted-foreground">
            Showing total visitors for the last 6 months. This is just some random text to test the
            layout. It spans multiple lines and should wrap around.
          </div>
        </div>
        <USeparator />
      </template>
      <form class="flex flex-col gap-4">
        <div class="flex flex-col gap-3">
          <label for="header" class="text-sm leading-none font-medium select-none">Header</label>
          <UInput id="header" :default-value="item.header" />
        </div>
        <div class="grid grid-cols-2 gap-4">
          <div class="flex flex-col gap-3">
            <label for="type" class="text-sm leading-none font-medium select-none">Type</label>
            <!-- The data holds values that are no option. The slot shows them all the same. -->
            <USelect id="type" :items="types" :default-value="item.type" class="w-full">
              <template #default="{ modelValue }">{{ modelValue }}</template>
            </USelect>
          </div>
          <div class="flex flex-col gap-3">
            <label for="status" class="text-sm leading-none font-medium select-none">Status</label>
            <USelect id="status" :items="statuses" :default-value="item.status" class="w-full">
              <template #default="{ modelValue }">{{ modelValue }}</template>
            </USelect>
          </div>
        </div>
        <div class="grid grid-cols-2 gap-4">
          <div class="flex flex-col gap-3">
            <label for="target" class="text-sm leading-none font-medium select-none">Target</label>
            <UInput id="target" :default-value="item.target" />
          </div>
          <div class="flex flex-col gap-3">
            <label for="limit" class="text-sm leading-none font-medium select-none">Limit</label>
            <UInput id="limit" :default-value="item.limit" />
          </div>
        </div>
        <div class="flex flex-col gap-3">
          <label for="reviewer" class="text-sm leading-none font-medium select-none"
            >Reviewer</label
          >
          <USelect id="reviewer" :items="reviewers" :default-value="item.reviewer" class="w-full">
            <template #default="{ modelValue }">{{ modelValue }}</template>
          </USelect>
        </div>
      </form>
    </template>

    <template #footer>
      <UButton block label="Submit" />
      <UButton block color="neutral" variant="outline" label="Done" @click="open = false" />
    </template>
  </UDrawer>
</template>
