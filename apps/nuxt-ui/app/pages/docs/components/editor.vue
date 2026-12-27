<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import EditorCompletionExample from "~/docs/examples/editor/EditorCompletionExample.vue";
import EditorDragHandleExample from "~/docs/examples/editor/EditorDragHandleExample.vue";
import EditorEmojiMenuExample from "~/docs/examples/editor/EditorEmojiMenuExample.vue";
import EditorExample from "~/docs/examples/editor/EditorExample.vue";
import EditorImageUploadExample from "~/docs/examples/editor/EditorImageUploadExample.vue";
import EditorMentionMenuExample from "~/docs/examples/editor/EditorMentionMenuExample.vue";
import EditorSuggestionMenuExample from "~/docs/examples/editor/EditorSuggestionMenuExample.vue";
import EditorToolbarExample from "~/docs/examples/editor/EditorToolbarExample.vue";
const demo1 = {
  modelValue: {
    type: "doc",
    content: [
      { type: "heading", attrs: { level: 1 }, content: [{ type: "text", text: "Hello World" }] },
      {
        type: "paragraph",
        content: [
          { type: "text", text: "This is a " },
          { type: "text", marks: [{ type: "bold" }], text: "rich text" },
          { type: "text", text: " editor." },
        ],
      },
    ],
  },
  class: "w-full min-h-21",
};
const demo2 = {
  modelValue: "<h1>Hello World</h1>\n<p>This is a <strong>rich text</strong> editor.</p>\n",
  contentType: "html",
  class: "w-full min-h-21",
};
const demo3 = { modelValue: "", placeholder: "Start writing...", class: "w-full min-h-7" };
</script>
<template>
  <DocsPage slug="editor">
    <DocsSection title="Usage">
      <DocsDemo frame-class="relative h-176 overflow-y-auto !p-0 rounded-b-md" v-slot="{ props }">
        <EditorExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Content">
      <DocsDemo theme="editor" :props="demo1" frame-class="p-8" v-slot="{ props }">
        <UEditor v-bind="props"></UEditor>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Content Type">
      <DocsDemo theme="editor" :props="demo2" frame-class="p-8" v-slot="{ props }">
        <UEditor v-bind="props"></UEditor>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Placeholder">
      <DocsDemo theme="editor" :props="demo3" frame-class="p-8" v-slot="{ props }">
        <UEditor v-bind="props"></UEditor>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With toolbar">
      <DocsDemo frame-class="p-8" v-slot="{ props }">
        <EditorToolbarExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With drag handle">
      <DocsDemo frame-class="p-8" v-slot="{ props }">
        <EditorDragHandleExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With suggestion menu">
      <DocsDemo frame-class="p-8" v-slot="{ props }">
        <EditorSuggestionMenuExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With mention menu">
      <DocsDemo frame-class="p-8" v-slot="{ props }">
        <EditorMentionMenuExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With emoji menu">
      <DocsDemo frame-class="p-8" v-slot="{ props }">
        <EditorEmojiMenuExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With image upload">
      <DocsDemo frame-class="!p-0" v-slot="{ props }">
        <EditorImageUploadExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With AI completion">
      <DocsDemo frame-class="!p-0" v-slot="{ props }">
        <EditorCompletionExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
