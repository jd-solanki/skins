<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import SplitterCollapsibleExample from "~/docs/examples/splitter/SplitterCollapsibleExample.vue";
import SplitterCustomHandleExample from "~/docs/examples/splitter/SplitterCustomHandleExample.vue";
import SplitterExample from "~/docs/examples/splitter/SplitterExample.vue";
import SplitterNestedExample from "~/docs/examples/splitter/SplitterNestedExample.vue";
const demo1 = {
  id: "splitter-items",
  items: [
    {
      slot: "sidebar",
      minSize: 15,
      maxSize: 40,
      defaultSize: 25,
      class:
        "bg-elevated/50 border border-default rounded-xl items-center justify-center text-muted font-medium",
    },
    {
      slot: "main",
      defaultSize: 75,
      class:
        "bg-elevated/50 border border-default rounded-xl items-center justify-center text-muted font-medium",
    },
  ],
};
const demo2 = {
  id: "splitter-orientation",
  orientation: "vertical",
  items: [
    {
      slot: "first",
      class:
        "bg-elevated/50 border border-default rounded-xl items-center justify-center text-muted font-medium",
    },
    {
      slot: "second",
      class:
        "bg-elevated/50 border border-default rounded-xl items-center justify-center text-muted font-medium",
    },
  ],
};
</script>
<template>
  <DocsPage slug="splitter">
    <DocsSection title="Usage">
      <DocsDemo v-slot="{ props }">
        <SplitterExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Items">
      <DocsDemo theme="splitter" :props="demo1" frame-class="h-96" v-slot="{ props }">
        <USplitter v-bind="props"
          ><template #sidebar> Sidebar </template> <template #main> Main </template></USplitter
        >
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Orientation">
      <DocsDemo
        theme="splitter"
        :props="demo2"
        :controls="[{ key: 'orientation', label: 'orientation' }]"
        frame-class="h-96"
        v-slot="{ props }"
      >
        <USplitter v-bind="props"
          ><template #first> First </template> <template #second> Second </template></USplitter
        >
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With collapsible panel">
      <DocsDemo v-slot="{ props }">
        <SplitterCollapsibleExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With nested splitters">
      <DocsDemo v-slot="{ props }">
        <SplitterNestedExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With custom handle">
      <DocsDemo v-slot="{ props }">
        <SplitterCustomHandleExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
