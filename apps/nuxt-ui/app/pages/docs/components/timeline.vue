<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import TimelineAlternatingLayoutExample from "~/docs/examples/timeline/TimelineAlternatingLayoutExample.vue";
import TimelineCustomSlotExample from "~/docs/examples/timeline/TimelineCustomSlotExample.vue";
import TimelineModelValueExample from "~/docs/examples/timeline/TimelineModelValueExample.vue";
import TimelineSelectExample from "~/docs/examples/timeline/TimelineSelectExample.vue";
import TimelineSlotsExample from "~/docs/examples/timeline/TimelineSlotsExample.vue";
const demo1 = {
  defaultValue: 2,
  items: [
    {
      date: "Mar 15, 2025",
      title: "Project Kickoff",
      description:
        "Kicked off the project with team alignment. Set up project milestones and allocated resources.",
      icon: "i-lucide-rocket",
    },
    {
      date: "Mar 22 2025",
      title: "Design Phase",
      description:
        "User research and design workshops. Created wireframes and prototypes for user testing.",
      icon: "i-lucide-palette",
    },
    {
      date: "Mar 29 2025",
      title: "Development Sprint",
      description:
        "Frontend and backend development. Implemented core features and integrated with APIs.",
      icon: "i-lucide-code",
    },
    {
      date: "Apr 5 2025",
      title: "Testing & Deployment",
      description:
        "QA testing and performance optimization. Deployed the application to production.",
      icon: "i-lucide-check-circle",
    },
  ],
  class: "w-96",
};
const demo2 = {
  defaultValue: 2,
  items: [
    {
      date: "Mar 15, 2025",
      title: "Project Kickoff",
      description:
        "Kicked off the project with team alignment. Set up project milestones and allocated resources.",
      icon: "i-lucide-rocket",
    },
    {
      date: "Mar 22 2025",
      title: "Design Phase",
      description:
        "User research and design workshops. Created wireframes and prototypes for user testing.",
      icon: "i-lucide-palette",
    },
    {
      date: "Mar 29 2025",
      title: "Development Sprint",
      description:
        "Frontend and backend development. Implemented core features and integrated with APIs.",
      icon: "i-lucide-code",
    },
    {
      date: "Apr 5 2025",
      title: "Testing & Deployment",
      description:
        "QA testing and performance optimization. Deployed the application to production.",
      icon: "i-lucide-check-circle",
    },
  ],
  class: "w-96",
};
const demo3 = {
  color: "neutral",
  defaultValue: 2,
  items: [
    {
      date: "Mar 15, 2025",
      title: "Project Kickoff",
      description:
        "Kicked off the project with team alignment. Set up project milestones and allocated resources.",
      icon: "i-lucide-rocket",
    },
    {
      date: "Mar 22 2025",
      title: "Design Phase",
      description:
        "User research and design workshops. Created wireframes and prototypes for user testing.",
      icon: "i-lucide-palette",
    },
    {
      date: "Mar 29 2025",
      title: "Development Sprint",
      description:
        "Frontend and backend development. Implemented core features and integrated with APIs.",
      icon: "i-lucide-code",
    },
    {
      date: "Apr 5 2025",
      title: "Testing & Deployment",
      description:
        "QA testing and performance optimization. Deployed the application to production.",
      icon: "i-lucide-check-circle",
    },
  ],
  class: "w-96",
};
const demo4 = {
  size: "xs",
  defaultValue: 2,
  items: [
    {
      date: "Mar 15, 2025",
      title: "Project Kickoff",
      description:
        "Kicked off the project with team alignment. Set up project milestones and allocated resources.",
      icon: "i-lucide-rocket",
    },
    {
      date: "Mar 22 2025",
      title: "Design Phase",
      description:
        "User research and design workshops. Created wireframes and prototypes for user testing.",
      icon: "i-lucide-palette",
    },
    {
      date: "Mar 29 2025",
      title: "Development Sprint",
      description:
        "Frontend and backend development. Implemented core features and integrated with APIs.",
      icon: "i-lucide-code",
    },
    {
      date: "Apr 5 2025",
      title: "Testing & Deployment",
      description:
        "QA testing and performance optimization. Deployed the application to production.",
      icon: "i-lucide-check-circle",
    },
  ],
  class: "w-96",
};
const demo5 = {
  orientation: "horizontal",
  defaultValue: 2,
  items: [
    {
      date: "Mar 15, 2025",
      title: "Project Kickoff",
      description: "Kicked off the project with team alignment.",
      icon: "i-lucide-rocket",
    },
    {
      date: "Mar 22 2025",
      title: "Design Phase",
      description: "User research and design workshops.",
      icon: "i-lucide-palette",
    },
    {
      date: "Mar 29 2025",
      title: "Development Sprint",
      description: "Frontend and backend development.",
      icon: "i-lucide-code",
    },
    {
      date: "Apr 5 2025",
      title: "Testing & Deployment",
      description: "QA testing and performance optimization.",
      icon: "i-lucide-check-circle",
    },
  ],
  class: "w-full",
};
const demo6 = {
  reverse: true,
  modelValue: 2,
  orientation: "vertical",
  items: [
    {
      date: "Mar 15, 2025",
      title: "Project Kickoff",
      description: "Kicked off the project with team alignment.",
      icon: "i-lucide-rocket",
    },
    {
      date: "Mar 22 2025",
      title: "Design Phase",
      description: "User research and design workshops.",
      icon: "i-lucide-palette",
    },
    {
      date: "Mar 29 2025",
      title: "Development Sprint",
      description: "Frontend and backend development.",
      icon: "i-lucide-code",
    },
    {
      date: "Apr 5 2025",
      title: "Testing & Deployment",
      description: "QA testing and performance optimization.",
      icon: "i-lucide-check-circle",
    },
  ],
  class: "w-full",
};
</script>
<template>
  <DocsPage slug="timeline">
    <DocsSection title="Usage">
      <DocsDemo theme="timeline" :props="demo1" v-slot="{ props }">
        <UTimeline v-bind="props"></UTimeline>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Items">
      <DocsDemo theme="timeline" :props="demo2" v-slot="{ props }">
        <UTimeline v-bind="props"></UTimeline>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Color">
      <DocsDemo
        theme="timeline"
        :props="demo3"
        :controls="[{ key: 'color', label: 'color' }]"
        v-slot="{ props }"
      >
        <UTimeline v-bind="props"></UTimeline>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Size">
      <DocsDemo
        theme="timeline"
        :props="demo4"
        :controls="[{ key: 'size', label: 'size' }]"
        v-slot="{ props }"
      >
        <UTimeline v-bind="props"></UTimeline>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Orientation">
      <DocsDemo
        theme="timeline"
        :props="demo5"
        :controls="[{ key: 'orientation', label: 'orientation' }]"
        frame-class="overflow-x-auto"
        v-slot="{ props }"
      >
        <UTimeline v-bind="props"></UTimeline>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Reverse">
      <DocsDemo
        theme="timeline"
        :props="demo6"
        :controls="[
          { key: 'reverse', label: 'reverse' },
          { key: 'modelValue', label: 'modelValue' },
          { key: 'orientation', label: 'orientation' },
        ]"
        frame-class="overflow-x-auto"
        v-slot="{ props }"
      >
        <UTimeline v-bind="props"></UTimeline>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Control active item">
      <DocsDemo v-slot="{ props }">
        <TimelineModelValueExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With select event">
      <DocsDemo v-slot="{ props }">
        <TimelineSelectExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With alternating layout">
      <DocsDemo v-slot="{ props }">
        <TimelineAlternatingLayoutExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With custom slot">
      <DocsDemo v-slot="{ props }">
        <TimelineCustomSlotExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With slots">
      <DocsDemo v-slot="{ props }">
        <TimelineSlotsExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
