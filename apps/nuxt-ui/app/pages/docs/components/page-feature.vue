<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
const demo1 = { title: "Theme", class: "w-96" };
const demo2 = {
  title: "Theme",
  description: "Customize Nuxt UI with your own colors, fonts, and more.",
  class: "w-96",
};
const demo3 = {
  title: "Theme",
  description: "Customize Nuxt UI with your own colors, fonts, and more.",
  icon: "i-lucide-swatch-book",
  class: "w-96",
};
const demo4 = {
  title: "Theme",
  description: "Customize Nuxt UI with your own colors, fonts, and more.",
  icon: "i-lucide-swatch-book",
  to: "/docs/getting-started/theme/design-system",
  target: "_blank",
  class: "w-96",
};
const demo5 = {
  orientation: "vertical",
  title: "Theme",
  description: "Customize Nuxt UI with your own colors, fonts, and more.",
  icon: "i-lucide-swatch-book",
  class: "w-96",
};
</script>
<template>
  <DocsPage slug="page-feature">
    <DocsSection title="Title">
      <DocsDemo
        theme="pageFeature"
        :props="demo1"
        :controls="[{ key: 'title', label: 'title' }]"
        v-slot="{ props }"
      >
        <UPageFeature v-bind="props"></UPageFeature>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Description">
      <DocsDemo
        theme="pageFeature"
        :props="demo2"
        :controls="[{ key: 'description', label: 'description' }]"
        v-slot="{ props }"
      >
        <UPageFeature v-bind="props"></UPageFeature>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Icon">
      <DocsDemo
        theme="pageFeature"
        :props="demo3"
        :controls="[{ key: 'icon', label: 'icon' }]"
        v-slot="{ props }"
      >
        <UPageFeature v-bind="props"></UPageFeature>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Link">
      <DocsDemo
        theme="pageFeature"
        :props="demo4"
        :controls="[{ key: 'to', label: 'to' }]"
        v-slot="{ props }"
      >
        <UPageFeature v-bind="props"></UPageFeature>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Orientation">
      <DocsDemo
        theme="pageFeature"
        :props="demo5"
        :controls="[{ key: 'orientation', label: 'orientation' }]"
        v-slot="{ props }"
      >
        <UPageFeature v-bind="props"></UPageFeature>
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
