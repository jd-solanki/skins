<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import PageListDivideExample from "~/docs/examples/page/PageListDivideExample.vue";
import PageListExample from "~/docs/examples/page/PageListExample.vue";
const demo1 = { class: "w-full" };
const demo2 = { class: "w-full" };
</script>
<template>
  <DocsPage slug="page-list">
    <DocsSection title="Usage">
      <DocsDemo :props="demo1" v-slot="{ props }">
        <PageListExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Divide">
      <DocsDemo :props="demo2" v-slot="{ props }">
        <PageListDivideExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
