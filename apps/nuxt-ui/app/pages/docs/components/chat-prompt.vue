<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import ChatPromptEditorExample from "~/docs/examples/chat/ChatPromptEditorExample.vue";
import ChatPromptExample from "~/docs/examples/chat/ChatPromptExample.vue";
import ChatPromptFilesExample from "~/docs/examples/chat/ChatPromptFilesExample.vue";
import ChatPromptQueueExample from "~/docs/examples/chat/ChatPromptQueueExample.vue";
const demo1 = { variant: "soft", autofocus: false };
</script>
<template>
  <DocsPage slug="chat-prompt">
    <DocsSection title="Usage">
      <DocsDemo v-slot="{ props }">
        <ChatPromptExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Variant">
      <DocsDemo
        theme="chatPrompt"
        :props="demo1"
        :controls="[{ key: 'variant', label: 'variant' }]"
        v-slot="{ props }"
      >
        <UChatPrompt v-bind="props"></UChatPrompt>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Files">
      <DocsDemo v-slot="{ props }">
        <ChatPromptFilesExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Queue">
      <DocsDemo v-slot="{ props }">
        <ChatPromptQueueExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With an Editor">
      <DocsDemo frame-class="justify-center" v-slot="{ props }">
        <ChatPromptEditorExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
