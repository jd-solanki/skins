<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import ChangelogVersionsStickyExample from "~/docs/examples/changelog/ChangelogVersionsStickyExample.vue";
const demo1 = {
  versions: [
    {
      title: "Nuxt 3.17",
      description:
        "Nuxt 3.17 is out - bringing a major reworking of the async data layer, a new built-in component, better warnings, and performance improvements!",
      image: "https://nuxt.com/assets/blog/v3.17.png",
      date: "2025-04-27",
      to: "https://nuxt.com/blog/v3-17",
      target: "_blank",
      "ui.container": "max-w-lg",
    },
    {
      title: "Nuxt 3.16",
      description: "Nuxt 3.16 is out - packed with features and performance improvements!",
      image: "https://nuxt.com/assets/blog/v3.16.png",
      date: "2025-03-07",
      to: "https://nuxt.com/blog/v3-16",
      target: "_blank",
      "ui.container": "max-w-lg",
    },
    {
      title: "Nuxt 3.15",
      description: "Nuxt 3.15 is out - with Vite 6, better HMR and faster performance!",
      image: "https://nuxt.com/assets/blog/v3.15.png",
      date: "2024-12-24",
      to: "https://nuxt.com/blog/v3-15",
      target: "_blank",
      "ui.container": "max-w-lg",
    },
  ],
  class: "w-full",
};
const demo2 = {
  indicator: false,
  versions: [
    {
      title: "Nuxt 3.17",
      description:
        "Nuxt 3.17 is out - bringing a major reworking of the async data layer, a new built-in component, better warnings, and performance improvements!",
      image: "https://nuxt.com/assets/blog/v3.17.png",
      date: "2025-04-27",
      to: "https://nuxt.com/blog/v3-17",
      target: "_blank",
      "ui.container": "max-w-lg",
    },
    {
      title: "Nuxt 3.16",
      description: "Nuxt 3.16 is out - packed with features and performance improvements!",
      image: "https://nuxt.com/assets/blog/v3.16.png",
      date: "2025-03-07",
      to: "https://nuxt.com/blog/v3-16",
      target: "_blank",
      "ui.container": "max-w-lg",
    },
    {
      title: "Nuxt 3.15",
      description: "Nuxt 3.15 is out - with Vite 6, better HMR and faster performance!",
      image: "https://nuxt.com/assets/blog/v3.15.png",
      date: "2024-12-24",
      to: "https://nuxt.com/blog/v3-15",
      target: "_blank",
      "ui.container": "max-w-lg",
    },
  ],
  class: "w-full",
};
const demo3 = {
  indicatorMotion: true,
  versions: [
    {
      title: "Nuxt 3.17",
      description:
        "Nuxt 3.17 is out - bringing a major reworking of the async data layer, a new built-in component, better warnings, and performance improvements!",
      image: "https://nuxt.com/assets/blog/v3.17.png",
      date: "2025-04-27",
      to: "https://nuxt.com/blog/v3-17",
      target: "_blank",
      "ui.container": "max-w-lg",
    },
    {
      title: "Nuxt 3.16",
      description: "Nuxt 3.16 is out - packed with features and performance improvements!",
      image: "https://nuxt.com/assets/blog/v3.16.png",
      date: "2025-03-07",
      to: "https://nuxt.com/blog/v3-16",
      target: "_blank",
      "ui.container": "max-w-lg",
    },
    {
      title: "Nuxt 3.15",
      description: "Nuxt 3.15 is out - with Vite 6, better HMR and faster performance!",
      image: "https://nuxt.com/assets/blog/v3.15.png",
      date: "2024-12-24",
      to: "https://nuxt.com/blog/v3-15",
      target: "_blank",
      "ui.container": "max-w-lg",
    },
  ],
  class: "w-full",
};
const demo4 = { class: "w-full" };
</script>
<template>
  <DocsPage slug="changelog-versions">
    <DocsSection title="Versions">
      <DocsDemo theme="changelogVersions" :props="demo1" v-slot="{ props }">
        <UChangelogVersions v-bind="props"></UChangelogVersions>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Indicator">
      <DocsDemo
        theme="changelogVersions"
        :props="demo2"
        :controls="[{ key: 'indicator', label: 'indicator' }]"
        v-slot="{ props }"
      >
        <UChangelogVersions v-bind="props"></UChangelogVersions>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Indicator Motion">
      <DocsDemo
        theme="changelogVersions"
        :props="demo3"
        :controls="[{ key: 'indicatorMotion', label: 'indicatorMotion', items: [true, false] }]"
        v-slot="{ props }"
      >
        <UChangelogVersions v-bind="props"></UChangelogVersions>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With sticky indicator">
      <DocsDemo :props="demo4" frame-class="p-8" v-slot="{ props }">
        <ChangelogVersionsStickyExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
