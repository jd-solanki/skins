<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import ProgressGroupCustomColorExample from "~/docs/examples/progress-group/ProgressGroupCustomColorExample.vue";
import ProgressGroupItemExample from "~/docs/examples/progress-group/ProgressGroupItemExample.vue";
import ProgressGroupStatusExample from "~/docs/examples/progress-group/ProgressGroupStatusExample.vue";
const demo1 = {
  max: 128,
  items: [
    { label: "System", value: 24, color: "neutral", icon: "i-lucide-cog" },
    { label: "Apps", value: 8, color: "error", icon: "i-lucide-app-window" },
    { label: "Documents", value: 12, color: "warning", icon: "i-lucide-file" },
    { label: "Multimedia", value: 42, color: "success", icon: "i-lucide-film" },
  ],
  class: "w-96",
};
const demo2 = {
  items: [
    { label: "Compute", value: 42, color: "primary" },
    { label: "Storage", value: 18, color: "info" },
    { label: "Bandwidth", value: 9, color: "warning" },
  ],
  class: "w-96",
};
const demo3 = {
  max: 512,
  items: [
    { label: "Used", value: 128, color: "primary" },
    { label: "Reserved", value: 64, color: "neutral" },
  ],
  class: "w-96",
};
const demo4 = {
  status: true,
  max: 128,
  items: [
    { label: "System", value: 24, color: "neutral" },
    { label: "Apps", value: 8, color: "error" },
    { label: "Multimedia", value: 42, color: "success" },
  ],
  class: "w-96",
};
const demo5 = {
  color: "neutral",
  items: [
    { label: "Read", value: 42 },
    { label: "Write", value: 18 },
  ],
  class: "w-96",
};
const demo6 = {
  size: "xl",
  items: [
    { label: "Read", value: 42, color: "primary" },
    { label: "Write", value: 18, color: "info" },
  ],
  class: "w-96",
};
const demo7 = {
  orientation: "vertical",
  items: [
    { label: "Read", value: 42, color: "primary" },
    { label: "Write", value: 18, color: "info" },
  ],
  class: "h-48",
};
</script>
<template>
  <DocsPage slug="progress-group">
    <DocsSection title="Usage">
      <DocsDemo theme="progressGroup" :props="demo1" v-slot="{ props }">
        <UProgressGroup v-bind="props"></UProgressGroup>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Items">
      <DocsDemo theme="progressGroup" :props="demo2" v-slot="{ props }">
        <UProgressGroup v-bind="props"></UProgressGroup>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Max">
      <DocsDemo
        theme="progressGroup"
        :props="demo3"
        :controls="[{ key: 'max', label: 'max' }]"
        v-slot="{ props }"
      >
        <UProgressGroup v-bind="props"></UProgressGroup>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Status">
      <DocsDemo
        theme="progressGroup"
        :props="demo4"
        :controls="[
          { key: 'status', label: 'status' },
          { key: 'max', label: 'max' },
        ]"
        v-slot="{ props }"
      >
        <UProgressGroup v-bind="props"></UProgressGroup>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Color">
      <DocsDemo
        theme="progressGroup"
        :props="demo5"
        :controls="[{ key: 'color', label: 'color' }]"
        v-slot="{ props }"
      >
        <UProgressGroup v-bind="props"></UProgressGroup>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Size">
      <DocsDemo
        theme="progressGroup"
        :props="demo6"
        :controls="[{ key: 'size', label: 'size' }]"
        v-slot="{ props }"
      >
        <UProgressGroup v-bind="props"></UProgressGroup>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Orientation">
      <DocsDemo
        theme="progressGroup"
        :props="demo7"
        :controls="[{ key: 'orientation', label: 'orientation' }]"
        v-slot="{ props }"
      >
        <UProgressGroup v-bind="props"></UProgressGroup>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With status slot">
      <DocsDemo v-slot="{ props }">
        <ProgressGroupStatusExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With item slots">
      <DocsDemo v-slot="{ props }">
        <ProgressGroupItemExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With custom colors">
      <DocsDemo v-slot="{ props }">
        <ProgressGroupCustomColorExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
