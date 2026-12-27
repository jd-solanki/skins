<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
const demo1 = { modelValue: ["System"], items: ["System", "Light", "Dark"] };
const demo2 = { modelValue: ["System"], items: ["System", "Light", "Dark"] };
const demo3 = {
  modelValue: ["system"],
  items: [
    { label: "System", description: "Matches your device settings.", value: "system" },
    { label: "Light", description: "Always uses the light theme.", value: "light" },
    { label: "Dark", description: "Always uses the dark theme.", value: "dark" },
  ],
};
const demo4 = {
  modelValue: ["light"],
  valueKey: "id",
  items: [
    { label: "System", description: "Matches your device settings.", id: "system" },
    { label: "Light", description: "Always uses the light theme.", id: "light" },
    { label: "Dark", description: "Always uses the dark theme.", id: "dark" },
  ],
};
const demo5 = { legend: "Theme", defaultValue: ["System"], items: ["System", "Light", "Dark"] };
const demo6 = { color: "neutral", defaultValue: ["System"], items: ["System", "Light", "Dark"] };
const demo7 = {
  color: "primary",
  variant: "card",
  defaultValue: ["system"],
  items: [
    { label: "System", value: "system", description: "Matches your device settings." },
    { label: "Light", value: "light", description: "Always uses the light theme." },
    { label: "Dark", value: "dark", description: "Always uses the dark theme." },
  ],
};
const demo8 = {
  size: "xl",
  variant: "list",
  defaultValue: ["System"],
  items: ["System", "Light", "Dark"],
};
const demo9 = {
  orientation: "horizontal",
  variant: "list",
  defaultValue: ["System"],
  items: ["System", "Light", "Dark"],
};
const demo10 = {
  indicator: "hidden",
  orientation: "horizontal",
  variant: "table",
  defaultValue: ["System"],
  items: [
    { label: "System", icon: "i-lucide-monitor", value: "System", class: "w-20" },
    { label: "Light", icon: "i-lucide-sun", class: "w-20", value: "Light" },
    { label: "Dark", icon: "i-lucide-moon", class: "w-20", value: "Dark" },
  ],
};
const demo11 = { disabled: true, defaultValue: ["System"], items: ["System", "Light", "Dark"] };
const demo12 = { max: 2, defaultValue: ["System", "Light"], items: ["System", "Light", "Dark"] };
</script>
<template>
  <DocsPage slug="checkbox-group">
    <DocsSection title="Usage">
      <DocsDemo theme="checkboxGroup" :props="demo1" v-slot="{ props }">
        <UCheckboxGroup v-bind="props"></UCheckboxGroup>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Items">
      <DocsDemo theme="checkboxGroup" :props="demo2" v-slot="{ props }">
        <UCheckboxGroup v-bind="props"></UCheckboxGroup>
      </DocsDemo>
      <DocsDemo theme="checkboxGroup" :props="demo3" v-slot="{ props }">
        <UCheckboxGroup v-bind="props"></UCheckboxGroup>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Value Key">
      <DocsDemo theme="checkboxGroup" :props="demo4" v-slot="{ props }">
        <UCheckboxGroup v-bind="props"></UCheckboxGroup>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Legend">
      <DocsDemo
        theme="checkboxGroup"
        :props="demo5"
        :controls="[{ key: 'legend', label: 'legend' }]"
        v-slot="{ props }"
      >
        <UCheckboxGroup v-bind="props"></UCheckboxGroup>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Color">
      <DocsDemo
        theme="checkboxGroup"
        :props="demo6"
        :controls="[
          {
            key: 'color',
            label: 'color',
            items: ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral'],
          },
        ]"
        v-slot="{ props }"
      >
        <UCheckboxGroup v-bind="props"></UCheckboxGroup>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Variant">
      <DocsDemo
        theme="checkboxGroup"
        :props="demo7"
        :controls="[
          {
            key: 'color',
            label: 'color',
            items: ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral'],
          },
          { key: 'variant', label: 'variant', items: ['list', 'card', 'table'] },
        ]"
        v-slot="{ props }"
      >
        <UCheckboxGroup v-bind="props"></UCheckboxGroup>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Size">
      <DocsDemo
        theme="checkboxGroup"
        :props="demo8"
        :controls="[
          { key: 'size', label: 'size' },
          { key: 'variant', label: 'variant', items: ['list', 'card', 'table'] },
        ]"
        v-slot="{ props }"
      >
        <UCheckboxGroup v-bind="props"></UCheckboxGroup>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Orientation">
      <DocsDemo
        theme="checkboxGroup"
        :props="demo9"
        :controls="[
          { key: 'orientation', label: 'orientation' },
          { key: 'variant', label: 'variant', items: ['list', 'card', 'table'] },
        ]"
        v-slot="{ props }"
      >
        <UCheckboxGroup v-bind="props"></UCheckboxGroup>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Indicator">
      <DocsDemo
        theme="checkboxGroup"
        :props="demo10"
        :controls="[
          { key: 'indicator', label: 'indicator', items: ['start', 'end', 'hidden'] },
          { key: 'orientation', label: 'orientation' },
          { key: 'variant', label: 'variant', items: ['list', 'card', 'table'] },
        ]"
        v-slot="{ props }"
      >
        <UCheckboxGroup v-bind="props"></UCheckboxGroup>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Disabled">
      <DocsDemo
        theme="checkboxGroup"
        :props="demo11"
        :controls="[{ key: 'disabled', label: 'disabled' }]"
        v-slot="{ props }"
      >
        <UCheckboxGroup v-bind="props"></UCheckboxGroup>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Max">
      <DocsDemo
        theme="checkboxGroup"
        :props="demo12"
        :controls="[{ key: 'max', label: 'max' }]"
        v-slot="{ props }"
      >
        <UCheckboxGroup v-bind="props"></UCheckboxGroup>
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
