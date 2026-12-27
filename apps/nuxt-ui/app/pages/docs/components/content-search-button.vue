<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
const demo1 = { variant: "subtle" };
const demo2 = { collapsed: false };
const demo3 = { collapsed: false, kbds: ["alt", "O"] };
</script>
<template>
  <DocsPage slug="content-search-button">
    <DocsSection title="Usage">
      <DocsDemo theme="contentSearchButton" v-slot="{ props }">
        <UContentSearchButton v-bind="props"></UContentSearchButton>
      </DocsDemo>
      <DocsDemo theme="contentSearchButton" :props="demo1" v-slot="{ props }">
        <UContentSearchButton v-bind="props"></UContentSearchButton>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Collapsed">
      <DocsDemo
        theme="contentSearchButton"
        :props="demo2"
        :controls="[{ key: 'collapsed', label: 'collapsed' }]"
        v-slot="{ props }"
      >
        <UContentSearchButton v-bind="props"></UContentSearchButton>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Kbds">
      <DocsDemo
        theme="contentSearchButton"
        :props="demo3"
        :controls="[{ key: 'collapsed', label: 'collapsed' }]"
        v-slot="{ props }"
      >
        <UContentSearchButton v-bind="props"></UContentSearchButton>
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
