<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
const demo1 = { color: "primary", variant: "solid", icon: "i-lucide-arrow-up" };
const demo2 = {
  submittedColor: "neutral",
  submittedVariant: "subtle",
  submittedIcon: "i-lucide-square",
  status: "submitted",
};
const demo3 = {
  streamingColor: "neutral",
  streamingVariant: "subtle",
  streamingIcon: "i-lucide-square",
  status: "streaming",
};
const demo4 = {
  errorColor: "error",
  errorVariant: "soft",
  errorIcon: "i-lucide-rotate-ccw",
  status: "error",
};
</script>
<template>
  <DocsPage slug="chat-prompt-submit">
    <DocsSection title="Usage">
      <DocsDemo>
        <UChatPromptSubmit></UChatPromptSubmit>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Ready">
      <DocsDemo
        theme="chatPromptSubmit"
        :props="demo1"
        :controls="[
          {
            key: 'color',
            label: 'color',
            items: ['primary', 'secondary', 'success', 'warning', 'error', 'neutral'],
          },
          {
            key: 'variant',
            label: 'variant',
            items: ['solid', 'outline', 'soft', 'subtle', 'ghost'],
          },
          { key: 'icon', label: 'icon' },
        ]"
        v-slot="{ props }"
      >
        <UChatPromptSubmit v-bind="props"></UChatPromptSubmit>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Submitted">
      <DocsDemo
        theme="chatPromptSubmit"
        :props="demo2"
        :controls="[
          {
            key: 'submittedColor',
            label: 'submittedColor',
            items: ['primary', 'secondary', 'success', 'warning', 'error', 'neutral'],
          },
          {
            key: 'submittedVariant',
            label: 'submittedVariant',
            items: ['solid', 'outline', 'soft', 'subtle', 'ghost'],
          },
          { key: 'submittedIcon', label: 'submittedIcon' },
        ]"
        v-slot="{ props }"
      >
        <UChatPromptSubmit v-bind="props"></UChatPromptSubmit>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Streaming">
      <DocsDemo
        theme="chatPromptSubmit"
        :props="demo3"
        :controls="[
          {
            key: 'streamingColor',
            label: 'streamingColor',
            items: ['primary', 'secondary', 'success', 'warning', 'error', 'neutral'],
          },
          {
            key: 'streamingVariant',
            label: 'streamingVariant',
            items: ['solid', 'outline', 'soft', 'subtle', 'ghost'],
          },
          { key: 'streamingIcon', label: 'streamingIcon' },
        ]"
        v-slot="{ props }"
      >
        <UChatPromptSubmit v-bind="props"></UChatPromptSubmit>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Error">
      <DocsDemo
        theme="chatPromptSubmit"
        :props="demo4"
        :controls="[
          {
            key: 'errorColor',
            label: 'errorColor',
            items: ['primary', 'secondary', 'success', 'warning', 'error', 'neutral'],
          },
          {
            key: 'errorVariant',
            label: 'errorVariant',
            items: ['solid', 'outline', 'soft', 'subtle', 'ghost'],
          },
          { key: 'errorIcon', label: 'errorIcon' },
        ]"
        v-slot="{ props }"
      >
        <UChatPromptSubmit v-bind="props"></UChatPromptSubmit>
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
