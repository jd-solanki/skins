<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import ContainerExample from "~/docs/examples/container/ContainerExample.vue";
const demo1 = { class: "w-full" };
</script>
<template>
  <DocsPage slug="container">
    <DocsSection title="Usage">
      <DocsDemo :props="demo1" v-slot="{ props }">
        <ContainerExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
