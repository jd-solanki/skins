<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import ContentSurroundExample from "~/docs/examples/content/ContentSurroundExample.vue";
const demo1 = { class: "w-full" };
const demo2 = {
  prevIcon: "i-lucide-chevron-left",
  nextIcon: "i-lucide-chevron-right",
  surround: [
    {
      title: "ContentSearchButton",
      path: "/docs/components/content-search-button",
      stem: "docs/2.components/content-search-button",
      description: "A pre-styled Button to open the ContentSearch modal.",
    },
    {
      title: "ContentToc",
      path: "/docs/components/content-toc",
      stem: "docs/2.components/content-toc",
      description: "A sticky Table of Contents with customizable slots.",
    },
  ],
};
</script>
<template>
  <DocsPage slug="content-surround">
    <DocsSection title="Usage">
      <DocsDemo :props="demo1" v-slot="{ props }">
        <ContentSurroundExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Prev / Next">
      <DocsDemo
        theme="contentSurround"
        :props="demo2"
        :controls="[
          { key: 'prevIcon', label: 'prevIcon' },
          { key: 'nextIcon', label: 'nextIcon' },
        ]"
        v-slot="{ props }"
      >
        <UContentSurround v-bind="props"></UContentSurround>
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
