<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import EditorSuggestionMenuExample from "~/docs/examples/editor/EditorSuggestionMenuExample.vue";
import EditorSuggestionMenuItemsExample from "~/docs/examples/editor/EditorSuggestionMenuItemsExample.vue";
</script>
<template>
  <DocsPage slug="editor-suggestion-menu">
    <DocsSection title="Usage">
      <DocsDemo frame-class="p-8" v-slot="{ props }">
        <EditorSuggestionMenuExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Items">
      <DocsDemo frame-class="p-8" v-slot="{ props }">
        <EditorSuggestionMenuItemsExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
