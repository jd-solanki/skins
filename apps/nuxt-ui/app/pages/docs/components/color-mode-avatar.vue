<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
const demo1 = { light: "https://github.com/vuejs.png", dark: "https://github.com/nuxt.png" };
</script>
<template>
  <DocsPage slug="color-mode-avatar">
    <DocsSection title="Usage">
      <DocsDemo
        theme="colorModeAvatar"
        :props="demo1"
        :controls="[
          { key: 'light', label: 'light' },
          { key: 'dark', label: 'dark' },
        ]"
        v-slot="{ props }"
      >
        <UColorModeAvatar v-bind="props"></UColorModeAvatar>
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
