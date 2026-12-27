<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
const demo1 = {
  links: [
    {
      label: "Edit this page",
      icon: "i-lucide-file-pen",
      to: "https://github.com/nuxt/ui/blob/v4/docs/content/docs/2.components/page-links.md",
    },
    { label: "Star on GitHub", icon: "i-lucide-star", to: "https://github.com/nuxt/ui" },
    { label: "Releases", icon: "i-lucide-rocket", to: "https://github.com/nuxt/ui/releases" },
  ],
};
const demo2 = {
  links: [
    {
      label: "Edit this page",
      icon: "i-lucide-file-pen",
      to: "https://github.com/nuxt/ui/blob/v4/docs/content/docs/2.components/page-links.md",
    },
    { label: "Star on GitHub", icon: "i-lucide-star", to: "https://github.com/nuxt/ui" },
    { label: "Releases", icon: "i-lucide-rocket", to: "https://github.com/nuxt/ui/releases" },
  ],
};
const demo3 = {
  title: "Community",
  links: [
    {
      label: "Edit this page",
      icon: "i-lucide-file-pen",
      to: "https://github.com/nuxt/ui/blob/v4/docs/content/docs/2.components/page-links.md",
    },
    { label: "Star on GitHub", icon: "i-lucide-star", to: "https://github.com/nuxt/ui" },
    { label: "Releases", icon: "i-lucide-rocket", to: "https://github.com/nuxt/ui/releases" },
  ],
};
</script>
<template>
  <DocsPage slug="page-links">
    <DocsSection title="Usage">
      <DocsDemo theme="pageLinks" :props="demo1" v-slot="{ props }">
        <UPageLinks v-bind="props"></UPageLinks>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Links">
      <DocsDemo theme="pageLinks" :props="demo2" v-slot="{ props }">
        <UPageLinks v-bind="props"></UPageLinks>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Title">
      <DocsDemo
        theme="pageLinks"
        :props="demo3"
        :controls="[{ key: 'title', label: 'title' }]"
        v-slot="{ props }"
      >
        <UPageLinks v-bind="props"></UPageLinks>
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
