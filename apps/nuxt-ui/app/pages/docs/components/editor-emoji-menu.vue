<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import EditorEmojiMenuExample from "~/docs/examples/editor/EditorEmojiMenuExample.vue";
import EditorEmojiMenuItemsExample from "~/docs/examples/editor/EditorEmojiMenuItemsExample.vue";
</script>
<template>
  <DocsPage slug="editor-emoji-menu">
    <DocsSection title="Usage">
      <DocsDemo frame-class="p-8" v-slot="{ props }">
        <EditorEmojiMenuExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Items">
      <DocsDemo frame-class="p-8" v-slot="{ props }">
        <EditorEmojiMenuItemsExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
