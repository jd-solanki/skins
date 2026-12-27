<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
const demo1 = { text: "Thinking..." };
const demo2 = { text: "Thinking...", duration: 4 };
const demo3 = { text: "Thinking...", spread: 5 };
</script>
<template>
  <DocsPage slug="chat-shimmer">
    <DocsSection title="Text">
      <DocsDemo
        theme="chatShimmer"
        :props="demo1"
        :controls="[{ key: 'text', label: 'text' }]"
        v-slot="{ props }"
      >
        <UChatShimmer v-bind="props"></UChatShimmer>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Duration">
      <DocsDemo
        theme="chatShimmer"
        :props="demo2"
        :controls="[
          { key: 'text', label: 'text' },
          { key: 'duration', label: 'duration' },
        ]"
        v-slot="{ props }"
      >
        <UChatShimmer v-bind="props"></UChatShimmer>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Spread">
      <DocsDemo
        theme="chatShimmer"
        :props="demo3"
        :controls="[
          { key: 'text', label: 'text' },
          { key: 'spread', label: 'spread' },
        ]"
        v-slot="{ props }"
      >
        <UChatShimmer v-bind="props"></UChatShimmer>
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
