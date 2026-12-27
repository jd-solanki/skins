<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
const demo1 = {
  modelValue: "left",
  items: [
    { value: "left", icon: "i-lucide-align-left", "aria-label": "Align left" },
    { value: "center", icon: "i-lucide-align-center", "aria-label": "Align center" },
    { value: "right", icon: "i-lucide-align-right", "aria-label": "Align right" },
  ],
};
const demo2 = {
  defaultValue: "left",
  items: [
    { value: "left", icon: "i-lucide-align-left", "aria-label": "Align left" },
    { value: "center", icon: "i-lucide-align-center", "aria-label": "Align center" },
    { value: "right", icon: "i-lucide-align-right", "aria-label": "Align right" },
  ],
};
const demo3 = {
  defaultValue: "week",
  items: [
    { label: "Day", value: "day" },
    { label: "Week", value: "week" },
    { label: "Month", value: "month" },
  ],
};
const demo4 = {
  type: "multiple",
  defaultValue: ["bold", "italic"],
  items: [
    { value: "bold", icon: "i-lucide-bold", "aria-label": "Toggle bold" },
    { value: "italic", icon: "i-lucide-italic", "aria-label": "Toggle italic" },
    { value: "underline", icon: "i-lucide-underline", "aria-label": "Toggle underline" },
  ],
};
const demo5 = {
  orientation: "vertical",
  defaultValue: "week",
  items: [
    { label: "Day", value: "day" },
    { label: "Week", value: "week" },
    { label: "Month", value: "month" },
  ],
};
const demo6 = {
  attached: true,
  variant: "outline",
  activeVariant: "subtle",
  defaultValue: "week",
  items: [
    { label: "Day", value: "day" },
    { label: "Week", value: "week" },
    { label: "Month", value: "month" },
  ],
};
const demo7 = {
  color: "neutral",
  activeColor: "neutral",
  defaultValue: "week",
  items: [
    { label: "Day", value: "day" },
    { label: "Week", value: "week" },
    { label: "Month", value: "month" },
  ],
};
const demo8 = {
  variant: "outline",
  activeVariant: "subtle",
  defaultValue: "week",
  items: [
    { label: "Day", value: "day" },
    { label: "Week", value: "week" },
    { label: "Month", value: "month" },
  ],
};
const demo9 = {
  size: "xl",
  defaultValue: "week",
  items: [
    { label: "Day", value: "day" },
    { label: "Week", value: "week" },
    { label: "Month", value: "month" },
  ],
};
const demo10 = {
  disabled: true,
  defaultValue: "week",
  items: [
    { label: "Day", value: "day" },
    { label: "Week", value: "week" },
    { label: "Month", value: "month" },
  ],
};
</script>
<template>
  <DocsPage slug="toggle-group">
    <DocsSection title="Usage">
      <DocsDemo theme="toggleGroup" :props="demo1" v-slot="{ props }">
        <UToggleGroup v-bind="props"></UToggleGroup>
      </DocsDemo>
      <DocsDemo theme="toggleGroup" :props="demo2" v-slot="{ props }">
        <UToggleGroup v-bind="props"></UToggleGroup>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Items">
      <DocsDemo theme="toggleGroup" :props="demo3" v-slot="{ props }">
        <UToggleGroup v-bind="props"></UToggleGroup>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Multiple">
      <DocsDemo
        theme="toggleGroup"
        :props="demo4"
        :controls="[{ key: 'type', label: 'type', items: ['single', 'multiple'] }]"
        v-slot="{ props }"
      >
        <UToggleGroup v-bind="props"></UToggleGroup>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Orientation">
      <DocsDemo
        theme="toggleGroup"
        :props="demo5"
        :controls="[
          { key: 'orientation', label: 'orientation', items: ['horizontal', 'vertical'] },
        ]"
        v-slot="{ props }"
      >
        <UToggleGroup v-bind="props"></UToggleGroup>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Attached">
      <DocsDemo
        theme="toggleGroup"
        :props="demo6"
        :controls="[
          { key: 'attached', label: 'attached' },
          {
            key: 'variant',
            label: 'variant',
            items: ['solid', 'outline', 'soft', 'subtle', 'ghost', 'link'],
          },
          {
            key: 'activeVariant',
            label: 'activeVariant',
            items: ['solid', 'outline', 'soft', 'subtle', 'ghost', 'link'],
          },
        ]"
        v-slot="{ props }"
      >
        <UToggleGroup v-bind="props"></UToggleGroup>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Color">
      <DocsDemo
        theme="toggleGroup"
        :props="demo7"
        :controls="[
          {
            key: 'color',
            label: 'color',
            items: ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral'],
          },
          {
            key: 'activeColor',
            label: 'activeColor',
            items: ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral'],
          },
        ]"
        v-slot="{ props }"
      >
        <UToggleGroup v-bind="props"></UToggleGroup>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Variant">
      <DocsDemo
        theme="toggleGroup"
        :props="demo8"
        :controls="[
          {
            key: 'variant',
            label: 'variant',
            items: ['solid', 'outline', 'soft', 'subtle', 'ghost', 'link'],
          },
          {
            key: 'activeVariant',
            label: 'activeVariant',
            items: ['solid', 'outline', 'soft', 'subtle', 'ghost', 'link'],
          },
        ]"
        v-slot="{ props }"
      >
        <UToggleGroup v-bind="props"></UToggleGroup>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Size">
      <DocsDemo
        theme="toggleGroup"
        :props="demo9"
        :controls="[{ key: 'size', label: 'size', items: ['xs', 'sm', 'md', 'lg', 'xl'] }]"
        v-slot="{ props }"
      >
        <UToggleGroup v-bind="props"></UToggleGroup>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Disabled">
      <DocsDemo
        theme="toggleGroup"
        :props="demo10"
        :controls="[{ key: 'disabled', label: 'disabled' }]"
        v-slot="{ props }"
      >
        <UToggleGroup v-bind="props"></UToggleGroup>
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
