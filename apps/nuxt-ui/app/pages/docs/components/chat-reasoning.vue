<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import ChatReasoningExample from "~/docs/examples/chat/ChatReasoningExample.vue";
const demo1 = { text: "The user is asking about Vue components...", class: "w-60" };
const demo2 = {
  streaming: true,
  text: "The user is asking about Vue components...",
  class: "w-60",
};
const demo3 = {
  streaming: true,
  text: "The user is asking about Vue components...",
  shimmer: { duration: 2, spread: 2 },
  class: "w-60",
};
const demo4 = {
  icon: "i-lucide-brain",
  text: "The user is asking about Vue components...",
  class: "w-60",
};
const demo5 = {
  chevron: "leading",
  icon: "i-lucide-brain",
  text: "The user is asking about Vue components...",
  class: "w-60",
};
const demo6 = {
  chevronIcon: "i-lucide-arrow-down",
  text: "The user is asking about Vue components...",
  class: "w-60",
};
</script>
<template>
  <DocsPage slug="chat-reasoning">
    <DocsSection title="Usage">
      <DocsDemo frame-class="h-[252px]" v-slot="{ props }">
        <ChatReasoningExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Text">
      <DocsDemo
        theme="chatReasoning"
        :props="demo1"
        :controls="[{ key: 'text', label: 'text' }]"
        v-slot="{ props }"
      >
        <UChatReasoning v-bind="props"></UChatReasoning>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Streaming">
      <DocsDemo
        theme="chatReasoning"
        :props="demo2"
        :controls="[{ key: 'streaming', label: 'streaming' }]"
        v-slot="{ props }"
      >
        <UChatReasoning v-bind="props"></UChatReasoning>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Shimmer">
      <DocsDemo
        theme="chatReasoning"
        :props="demo3"
        :controls="[
          { key: 'streaming', label: 'streaming' },
          { key: 'shimmer.duration', label: 'shimmer.duration' },
          { key: 'shimmer.spread', label: 'shimmer.spread' },
        ]"
        v-slot="{ props }"
      >
        <UChatReasoning v-bind="props"></UChatReasoning>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Icon">
      <DocsDemo
        theme="chatReasoning"
        :props="demo4"
        :controls="[{ key: 'icon', label: 'icon' }]"
        v-slot="{ props }"
      >
        <UChatReasoning v-bind="props"></UChatReasoning>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Chevron">
      <DocsDemo
        theme="chatReasoning"
        :props="demo5"
        :controls="[
          { key: 'chevron', label: 'chevron' },
          { key: 'icon', label: 'icon' },
        ]"
        v-slot="{ props }"
      >
        <UChatReasoning v-bind="props"></UChatReasoning>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Chevron Icon">
      <DocsDemo
        theme="chatReasoning"
        :props="demo6"
        :controls="[{ key: 'chevronIcon', label: 'chevronIcon' }]"
        v-slot="{ props }"
      >
        <UChatReasoning v-bind="props"></UChatReasoning>
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
