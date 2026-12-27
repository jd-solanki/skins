<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import EditorToolbarCustomSlotExample from "~/docs/examples/editor/EditorToolbarCustomSlotExample.vue";
import EditorToolbarExample from "~/docs/examples/editor/EditorToolbarExample.vue";
import EditorToolbarImageExample from "~/docs/examples/editor/EditorToolbarImageExample.vue";
import EditorToolbarItemsExample from "~/docs/examples/editor/EditorToolbarItemsExample.vue";
import EditorToolbarLayoutExample from "~/docs/examples/editor/EditorToolbarLayoutExample.vue";
const demo1 = { layout: "bubble" };
</script>
<template>
  <DocsPage slug="editor-toolbar">
    <DocsSection title="Usage">
      <DocsDemo frame-class="p-8" v-slot="{ props }">
        <EditorToolbarExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Items">
      <DocsDemo frame-class="p-8" v-slot="{ props }">
        <EditorToolbarItemsExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Layout">
      <DocsDemo
        :props="demo1"
        :controls="[{ key: 'layout', label: 'Layout', items: ['fixed', 'bubble', 'floating'] }]"
        frame-class="p-8"
        v-slot="{ props }"
      >
        <EditorToolbarLayoutExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With image toolbar">
      <DocsDemo frame-class="p-8" v-slot="{ props }">
        <EditorToolbarImageExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With link popover">
      <DocsDemo frame-class="p-8" v-slot="{ props }">
        <EditorToolbarCustomSlotExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
