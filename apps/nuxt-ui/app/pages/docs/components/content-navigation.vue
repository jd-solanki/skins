<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import ContentNavigationExample from "~/docs/examples/content/ContentNavigationExample.vue";
const demo1 = { class: "w-full" };
const demo2 = {
  class: "w-full",
  type: "single",
  navigation: [
    {
      title: "Guide",
      icon: "i-lucide-book-open",
      path: "#getting-started",
      children: [
        { title: "Introduction", path: "#introduction", active: true },
        { title: "Installation", path: "#installation" },
      ],
    },
    {
      title: "Composables",
      icon: "i-lucide-database",
      path: "#composables",
      children: [
        { title: "defineShortcuts", path: "#defineshortcuts" },
        { title: "useModal", path: "#usemodal" },
      ],
    },
  ],
};
const demo3 = {
  class: "w-full",
  color: "neutral",
  navigation: [
    {
      title: "Guide",
      icon: "i-lucide-book-open",
      path: "#getting-started",
      children: [
        { title: "Introduction", path: "#introduction", active: true },
        { title: "Installation", path: "#installation" },
      ],
    },
    {
      title: "Composables",
      icon: "i-lucide-database",
      path: "#composables",
      children: [
        { title: "defineShortcuts", path: "#defineshortcuts" },
        { title: "useModal", path: "#usemodal" },
      ],
    },
  ],
};
const demo4 = {
  class: "w-full",
  variant: "link",
  navigation: [
    {
      title: "Guide",
      icon: "i-lucide-book-open",
      path: "#getting-started",
      children: [
        { title: "Introduction", path: "#introduction", active: true },
        { title: "Installation", path: "#installation" },
      ],
    },
    {
      title: "Composables",
      icon: "i-lucide-database",
      path: "#composables",
      children: [
        { title: "defineShortcuts", path: "#defineshortcuts" },
        { title: "useModal", path: "#usemodal" },
      ],
    },
  ],
};
const demo5 = {
  class: "w-full",
  highlight: true,
  highlightColor: "primary",
  color: "primary",
  variant: "pill",
  navigation: [
    {
      title: "Guide",
      icon: "i-lucide-book-open",
      path: "#getting-started",
      children: [
        { title: "Introduction", path: "#introduction", active: true },
        { title: "Installation", path: "#installation" },
      ],
    },
    {
      title: "Composables",
      icon: "i-lucide-database",
      path: "#composables",
      children: [
        { title: "defineShortcuts", path: "#defineshortcuts" },
        { title: "useModal", path: "#usemodal" },
      ],
    },
  ],
};
const demo6 = {
  class: "w-full",
  trailingIcon: "i-lucide-arrow-up",
  navigation: [
    {
      title: "Guide",
      icon: "i-lucide-book-open",
      path: "#getting-started",
      children: [
        { title: "Introduction", path: "#introduction", active: true },
        { title: "Installation", path: "#installation" },
      ],
    },
    {
      title: "Composables",
      icon: "i-lucide-database",
      path: "#composables",
      children: [
        { title: "defineShortcuts", path: "#defineshortcuts" },
        { title: "useModal", path: "#usemodal" },
      ],
    },
  ],
};
</script>
<template>
  <DocsPage slug="content-navigation">
    <DocsSection title="Usage">
      <DocsDemo
        :props="demo1"
        frame-class="h-96 overflow-y-auto"
        overflow-hidden
        v-slot="{ props }"
      >
        <ContentNavigationExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Type">
      <DocsDemo
        theme="contentNavigation"
        :props="demo2"
        :controls="[{ key: 'type', label: 'type', items: ['single', 'multiple'] }]"
        v-slot="{ props }"
      >
        <UContentNavigation v-bind="props"></UContentNavigation>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Color">
      <DocsDemo
        theme="contentNavigation"
        :props="demo3"
        :controls="[{ key: 'color', label: 'color' }]"
        v-slot="{ props }"
      >
        <UContentNavigation v-bind="props"></UContentNavigation>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Variant">
      <DocsDemo
        theme="contentNavigation"
        :props="demo4"
        :controls="[{ key: 'variant', label: 'variant', items: ['link', 'pill'] }]"
        v-slot="{ props }"
      >
        <UContentNavigation v-bind="props"></UContentNavigation>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Highlight">
      <DocsDemo
        theme="contentNavigation"
        :props="demo5"
        :controls="[
          { key: 'highlight', label: 'highlight' },
          { key: 'highlightColor', label: 'highlightColor' },
          { key: 'color', label: 'color' },
          { key: 'variant', label: 'variant' },
        ]"
        v-slot="{ props }"
      >
        <UContentNavigation v-bind="props"></UContentNavigation>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Trailing Icon">
      <DocsDemo
        theme="contentNavigation"
        :props="demo6"
        :controls="[{ key: 'trailingIcon', label: 'trailingIcon' }]"
        v-slot="{ props }"
      >
        <UContentNavigation v-bind="props"></UContentNavigation>
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
