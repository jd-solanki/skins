<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
const demo1 = { title: "PageHeader", class: "w-full" };
const demo2 = {
  title: "PageHeader",
  description: "A responsive page header with title, description and actions.",
  class: "w-full",
};
const demo3 = {
  title: "PageHeader",
  description: "A responsive page header with title, description and actions.",
  headline: "Components",
  class: "w-full",
};
const demo4 = {
  title: "PageHeader",
  description: "A responsive page header with title, description and actions.",
  headline: "Components",
  links: [
    {
      label: "GitHub",
      icon: "i-simple-icons-github",
      to: "https://github.com/nuxt/ui/tree/v4/src/runtime/components/PageHeader.vue",
      target: "_blank",
    },
  ],
  class: "w-full",
};
</script>
<template>
  <DocsPage slug="page-header">
    <DocsSection title="Title">
      <DocsDemo
        theme="pageHeader"
        :props="demo1"
        :controls="[{ key: 'title', label: 'title' }]"
        v-slot="{ props }"
      >
        <UPageHeader v-bind="props"></UPageHeader>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Description">
      <DocsDemo
        theme="pageHeader"
        :props="demo2"
        :controls="[{ key: 'description', label: 'description' }]"
        v-slot="{ props }"
      >
        <UPageHeader v-bind="props"></UPageHeader>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Headline">
      <DocsDemo
        theme="pageHeader"
        :props="demo3"
        :controls="[{ key: 'headline', label: 'headline' }]"
        v-slot="{ props }"
      >
        <UPageHeader v-bind="props"></UPageHeader>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Links">
      <DocsDemo theme="pageHeader" :props="demo4" v-slot="{ props }">
        <UPageHeader v-bind="props"></UPageHeader>
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
