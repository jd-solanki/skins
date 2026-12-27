<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import EditorDragHandleDropdownMenuExample from "~/docs/examples/editor/EditorDragHandleDropdownMenuExample.vue";
import EditorDragHandleExample from "~/docs/examples/editor/EditorDragHandleExample.vue";
import EditorDragHandleSuggestionMenuExample from "~/docs/examples/editor/EditorDragHandleSuggestionMenuExample.vue";
</script>
<template>
  <DocsPage slug="editor-drag-handle">
    <DocsSection title="Usage">
      <DocsDemo frame-class="p-8" v-slot="{ props }">
        <EditorDragHandleExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With dropdown menu">
      <DocsDemo frame-class="p-8" v-slot="{ props }">
        <EditorDragHandleDropdownMenuExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With suggestion menu">
      <DocsDemo frame-class="!p-0" v-slot="{ props }">
        <EditorDragHandleSuggestionMenuExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
