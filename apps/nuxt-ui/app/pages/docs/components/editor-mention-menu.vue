<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import EditorMentionMenuExample from "~/docs/examples/editor/EditorMentionMenuExample.vue";
import EditorMentionMenuIgnoreFilterExample from "~/docs/examples/editor/EditorMentionMenuIgnoreFilterExample.vue";
import EditorMentionMenuItemsExample from "~/docs/examples/editor/EditorMentionMenuItemsExample.vue";
</script>
<template>
  <DocsPage slug="editor-mention-menu">
    <DocsSection title="Usage">
      <DocsDemo frame-class="p-8" v-slot="{ props }">
        <EditorMentionMenuExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Items">
      <DocsDemo frame-class="p-8" v-slot="{ props }">
        <EditorMentionMenuItemsExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With ignore filter">
      <DocsDemo frame-class="p-8" v-slot="{ props }">
        <EditorMentionMenuIgnoreFilterExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
