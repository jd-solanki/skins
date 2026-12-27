<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import PageGridBentoExample from "~/docs/examples/page/PageGridBentoExample.vue";
import PageGridExample from "~/docs/examples/page/PageGridExample.vue";
</script>
<template>
  <DocsPage slug="page-grid">
    <DocsSection title="Usage">
      <DocsDemo frame-class="p-8" v-slot="{ props }">
        <PageGridExample v-bind="props" />
      </DocsDemo>
      <DocsDemo frame-class="p-8" v-slot="{ props }">
        <PageGridBentoExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
