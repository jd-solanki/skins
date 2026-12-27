<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import IconSvgExample from "~/docs/examples/icon/IconSvgExample.vue";
const demo1 = { name: "i-lucide-lightbulb", class: "size-5" };
</script>
<template>
  <DocsPage slug="icon">
    <DocsSection title="Usage">
      <DocsDemo
        theme="icon"
        :props="demo1"
        :controls="[
          { key: 'name', label: 'name' },
          { key: 'class', label: 'class' },
        ]"
        v-slot="{ props }"
      >
        <UIcon v-bind="props"></UIcon>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="SVG">
      <DocsDemo v-slot="{ props }">
        <IconSvgExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
