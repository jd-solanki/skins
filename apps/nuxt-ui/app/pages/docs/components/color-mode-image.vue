<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
const demo1 = {
  light: "https://picsum.photos/id/29/400",
  dark: "https://picsum.photos/id/46/400",
  width: 200,
  height: 200,
};
</script>
<template>
  <DocsPage slug="color-mode-image">
    <DocsSection title="Usage">
      <DocsDemo
        theme="colorModeImage"
        :props="demo1"
        :controls="[
          { key: 'light', label: 'light' },
          { key: 'dark', label: 'dark' },
        ]"
        v-slot="{ props }"
      >
        <UColorModeImage v-bind="props"></UColorModeImage>
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
