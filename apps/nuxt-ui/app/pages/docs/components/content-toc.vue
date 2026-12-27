<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import ContentTocExample from "~/docs/examples/content/ContentTocExample.vue";
const demo1 = { class: "w-full" };
const demo2 = {
  title: "On this page",
  class: "w-full",
  links: [
    {
      id: "usage",
      depth: 2,
      text: "Usage",
      children: [
        { id: "title", depth: 3, text: "Title" },
        { id: "color", depth: 3, text: "Color" },
        { id: "highlight", depth: 3, text: "Highlight" },
        { id: "highlight-color", depth: 3, text: "Highlight Color" },
        { id: "highlight-variant", depth: 3, text: "Highlight Variant" },
      ],
    },
  ],
};
const demo3 = {
  color: "neutral",
  class: "w-full",
  links: [
    {
      id: "usage",
      depth: 2,
      text: "Usage",
      children: [
        { id: "title", depth: 3, text: "Title" },
        { id: "color", depth: 3, text: "Color" },
        { id: "highlight", depth: 3, text: "Highlight" },
        { id: "highlight-color", depth: 3, text: "Highlight Color" },
        { id: "highlight-variant", depth: 3, text: "Highlight Variant" },
      ],
    },
  ],
};
const demo4 = {
  highlight: true,
  class: "w-full",
  links: [
    {
      id: "usage",
      depth: 2,
      text: "Usage",
      children: [
        { id: "title", depth: 3, text: "Title" },
        { id: "color", depth: 3, text: "Color" },
        { id: "highlight", depth: 3, text: "Highlight" },
        { id: "highlight-color", depth: 3, text: "Highlight Color" },
        { id: "highlight-variant", depth: 3, text: "Highlight Variant" },
      ],
    },
  ],
};
const demo5 = {
  highlight: true,
  highlightColor: "neutral",
  class: "w-full",
  links: [
    {
      id: "usage",
      depth: 2,
      text: "Usage",
      children: [
        { id: "title", depth: 3, text: "Title" },
        { id: "color", depth: 3, text: "Color" },
        { id: "highlight", depth: 3, text: "Highlight" },
        { id: "highlight-color", depth: 3, text: "Highlight Color" },
        { id: "highlight-variant", depth: 3, text: "Highlight Variant" },
      ],
    },
  ],
};
const demo6 = {
  highlight: true,
  highlightColor: "primary",
  highlightVariant: "circuit",
  class: "w-full",
  links: [
    {
      id: "usage",
      depth: 2,
      text: "Usage",
      children: [
        { id: "title", depth: 3, text: "Title" },
        { id: "color", depth: 3, text: "Color" },
        { id: "highlight", depth: 3, text: "Highlight" },
        { id: "highlight-color", depth: 3, text: "Highlight Color" },
        { id: "highlight-variant", depth: 3, text: "Highlight Variant" },
      ],
    },
    {
      id: "examples",
      depth: 2,
      text: "Examples",
      children: [{ id: "within-a-page", depth: 3, text: "Within a Page" }],
    },
    {
      id: "api",
      depth: 2,
      text: "API",
      children: [
        { id: "props", depth: 3, text: "Props" },
        { id: "slots", depth: 3, text: "Slots" },
        { id: "emits", depth: 3, text: "Emits" },
      ],
    },
    { id: "theme", depth: 2, text: "Theme" },
  ],
};
</script>
<template>
  <DocsPage slug="content-toc">
    <DocsSection title="Usage">
      <DocsDemo :props="demo1" v-slot="{ props }">
        <ContentTocExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Title">
      <DocsDemo
        theme="contentToc"
        :props="demo2"
        :controls="[{ key: 'title', label: 'title' }]"
        v-slot="{ props }"
      >
        <UContentToc v-bind="props"></UContentToc>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Color">
      <DocsDemo
        theme="contentToc"
        :props="demo3"
        :controls="[{ key: 'color', label: 'color' }]"
        v-slot="{ props }"
      >
        <UContentToc v-bind="props"></UContentToc>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Highlight">
      <DocsDemo
        theme="contentToc"
        :props="demo4"
        :controls="[{ key: 'highlight', label: 'highlight' }]"
        v-slot="{ props }"
      >
        <UContentToc v-bind="props"></UContentToc>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Highlight Color">
      <DocsDemo
        theme="contentToc"
        :props="demo5"
        :controls="[{ key: 'highlightColor', label: 'highlightColor' }]"
        v-slot="{ props }"
      >
        <UContentToc v-bind="props"></UContentToc>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Highlight Variant">
      <DocsDemo
        theme="contentToc"
        :props="demo6"
        :controls="[
          { key: 'highlightColor', label: 'highlightColor' },
          { key: 'highlightVariant', label: 'highlightVariant' },
        ]"
        v-slot="{ props }"
      >
        <UContentToc v-bind="props"></UContentToc>
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
