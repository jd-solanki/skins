<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import ChatToolApprovalExample from "~/docs/examples/chat/ChatToolApprovalExample.vue";
import ChatToolExample from "~/docs/examples/chat/ChatToolExample.vue";
const demo1 = { text: "Searched components", class: "w-60" };
const demo2 = { text: "Reading component", suffix: "Button", class: "w-60" };
const demo3 = { streaming: true, text: "Searching components...", class: "w-60" };
const demo4 = {
  streaming: true,
  text: "Searching components...",
  shimmer: { duration: 2, spread: 2 },
  class: "w-60",
};
const demo5 = { icon: "i-lucide-search", text: "Searched components", class: "w-60" };
const demo6 = { loading: true, text: "Searching components...", class: "w-60" };
const demo7 = {
  loading: true,
  loadingIcon: "i-lucide-loader",
  text: "Searching components...",
  class: "w-60",
};
const demo8 = { error: true, text: "Failed to search components", class: "w-60" };
const demo9 = {
  error: true,
  errorIcon: "i-lucide-circle-alert",
  text: "Failed to search components",
  class: "w-60",
};
const demo10 = {
  chevron: "leading",
  icon: "i-lucide-search",
  text: "Searched components",
  class: "w-60",
};
const demo11 = { chevronIcon: "i-lucide-arrow-down", text: "Searched components", class: "w-60" };
const demo12 = {
  variant: "card",
  text: "Searched components",
  icon: "i-lucide-search",
  chevron: "trailing",
  class: "w-60",
};
const demo13 = {
  actions: [{ label: "Approve" }, { label: "Deny", color: "neutral", variant: "soft" }],
  text: "Run terminal command",
  variant: "card",
  icon: "i-lucide-terminal",
  class: "w-60",
};
</script>
<template>
  <DocsPage slug="chat-tool">
    <DocsSection title="Usage">
      <DocsDemo v-slot="{ props }">
        <ChatToolExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Text">
      <DocsDemo
        theme="chatTool"
        :props="demo1"
        :controls="[{ key: 'text', label: 'text' }]"
        v-slot="{ props }"
      >
        <UChatTool v-bind="props"></UChatTool>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Suffix">
      <DocsDemo
        theme="chatTool"
        :props="demo2"
        :controls="[{ key: 'suffix', label: 'suffix' }]"
        v-slot="{ props }"
      >
        <UChatTool v-bind="props"></UChatTool>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Streaming">
      <DocsDemo
        theme="chatTool"
        :props="demo3"
        :controls="[{ key: 'streaming', label: 'streaming' }]"
        v-slot="{ props }"
      >
        <UChatTool v-bind="props"></UChatTool>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Shimmer">
      <DocsDemo
        theme="chatTool"
        :props="demo4"
        :controls="[
          { key: 'streaming', label: 'streaming' },
          { key: 'shimmer.duration', label: 'shimmer.duration' },
          { key: 'shimmer.spread', label: 'shimmer.spread' },
        ]"
        v-slot="{ props }"
      >
        <UChatTool v-bind="props"></UChatTool>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Icon">
      <DocsDemo
        theme="chatTool"
        :props="demo5"
        :controls="[{ key: 'icon', label: 'icon' }]"
        v-slot="{ props }"
      >
        <UChatTool v-bind="props"></UChatTool>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Loading">
      <DocsDemo
        theme="chatTool"
        :props="demo6"
        :controls="[{ key: 'loading', label: 'loading' }]"
        v-slot="{ props }"
      >
        <UChatTool v-bind="props"></UChatTool>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Loading Icon">
      <DocsDemo
        theme="chatTool"
        :props="demo7"
        :controls="[
          { key: 'loading', label: 'loading' },
          { key: 'loadingIcon', label: 'loadingIcon' },
        ]"
        v-slot="{ props }"
      >
        <UChatTool v-bind="props"></UChatTool>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Error">
      <DocsDemo
        theme="chatTool"
        :props="demo8"
        :controls="[{ key: 'error', label: 'error' }]"
        v-slot="{ props }"
      >
        <UChatTool v-bind="props"></UChatTool>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Error Icon">
      <DocsDemo
        theme="chatTool"
        :props="demo9"
        :controls="[
          { key: 'error', label: 'error' },
          { key: 'errorIcon', label: 'errorIcon' },
        ]"
        v-slot="{ props }"
      >
        <UChatTool v-bind="props"></UChatTool>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Chevron">
      <DocsDemo
        theme="chatTool"
        :props="demo10"
        :controls="[
          { key: 'chevron', label: 'chevron' },
          { key: 'icon', label: 'icon' },
        ]"
        v-slot="{ props }"
      >
        <UChatTool v-bind="props"><template #default> Tool output content </template></UChatTool>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Chevron Icon">
      <DocsDemo
        theme="chatTool"
        :props="demo11"
        :controls="[{ key: 'chevronIcon', label: 'chevronIcon' }]"
        v-slot="{ props }"
      >
        <UChatTool v-bind="props"><template #default> Tool output content </template></UChatTool>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Variant">
      <DocsDemo
        theme="chatTool"
        :props="demo12"
        :controls="[
          { key: 'variant', label: 'variant' },
          { key: 'chevron', label: 'chevron' },
        ]"
        v-slot="{ props }"
      >
        <UChatTool v-bind="props"><template #default> Tool output content </template></UChatTool>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Actions">
      <DocsDemo theme="chatTool" :props="demo13" v-slot="{ props }">
        <UChatTool v-bind="props"><template #default> $ pnpm run lint </template></UChatTool>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With approval flow">
      <DocsDemo v-slot="{ props }">
        <ChatToolApprovalExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
