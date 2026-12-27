<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import AccordionBodySlotExample from "~/docs/examples/accordion/AccordionBodySlotExample.vue";
import AccordionContentSlotExample from "~/docs/examples/accordion/AccordionContentSlotExample.vue";
import AccordionCustomSlotExample from "~/docs/examples/accordion/AccordionCustomSlotExample.vue";
import AccordionDragAndDropExample from "~/docs/examples/accordion/AccordionDragAndDropExample.vue";
import AccordionMarkdownExample from "~/docs/examples/accordion/AccordionMarkdownExample.vue";
import AccordionModelValueExample from "~/docs/examples/accordion/AccordionModelValueExample.vue";
const demo1 = {
  defaultValue: "0",
  class: "px-4 max-w-lg",
  ui: { content: "text-muted" },
  items: [
    {
      label: "Is Nuxt UI free to use?",
      content:
        "Yes! Nuxt UI is completely free and open source under the MIT license. All 125+ components are available to everyone.",
    },
    {
      label: "Can I use Nuxt UI with Vue without Nuxt?",
      content:
        "Yes! While optimized for Nuxt, Nuxt UI works perfectly with standalone Vue projects via our Vite plugin. You can follow the [installation guide](/docs/getting-started/installation/vue) to get started.",
    },
    {
      label: "Is Nuxt UI production-ready?",
      content:
        "Yes! Nuxt UI is used in production by thousands of applications with extensive tests, regular updates, and active maintenance.",
    },
  ],
};
const demo2 = {
  class: "px-4",
  items: [
    {
      label: "Icons",
      icon: "i-lucide-smile",
      content: "You have nothing to do, @nuxt/icon will handle it automatically.",
    },
    {
      label: "Colors",
      icon: "i-lucide-swatch-book",
      content: "Choose a primary and a neutral color from your Tailwind CSS theme.",
    },
    {
      label: "Components",
      icon: "i-lucide-box",
      content:
        "You can customize components by using the `class` / `ui` props or in your app.config.ts.",
    },
  ],
};
const demo3 = {
  class: "px-4",
  type: "multiple",
  items: [
    {
      label: "Icons",
      icon: "i-lucide-smile",
      content: "You have nothing to do, @nuxt/icon will handle it automatically.",
    },
    {
      label: "Colors",
      icon: "i-lucide-swatch-book",
      content: "Choose a primary and a neutral color from your Tailwind CSS theme.",
    },
    {
      label: "Components",
      icon: "i-lucide-box",
      content:
        "You can customize components by using the `class` / `ui` props or in your app.config.ts.",
    },
  ],
};
const demo4 = {
  class: "px-4",
  collapsible: false,
  items: [
    {
      label: "Icons",
      icon: "i-lucide-smile",
      content: "You have nothing to do, @nuxt/icon will handle it automatically.",
    },
    {
      label: "Colors",
      icon: "i-lucide-swatch-book",
      content: "Choose a primary and a neutral color from your Tailwind CSS theme.",
    },
    {
      label: "Components",
      icon: "i-lucide-box",
      content:
        "You can customize components by using the `class` / `ui` props or in your app.config.ts.",
    },
  ],
};
const demo5 = {
  class: "px-4",
  unmountOnHide: false,
  items: [
    {
      label: "Icons",
      icon: "i-lucide-smile",
      content: "You have nothing to do, @nuxt/icon will handle it automatically.",
    },
    {
      label: "Colors",
      icon: "i-lucide-swatch-book",
      content: "Choose a primary and a neutral color from your Tailwind CSS theme.",
    },
    {
      label: "Components",
      icon: "i-lucide-box",
      content:
        "You can customize components by using the `class` / `ui` props or in your app.config.ts.",
    },
  ],
};
const demo6 = {
  class: "px-4",
  disabled: true,
  items: [
    {
      label: "Icons",
      icon: "i-lucide-smile",
      content: "You have nothing to do, @nuxt/icon will handle it automatically.",
    },
    {
      label: "Colors",
      icon: "i-lucide-swatch-book",
      content: "Choose a primary and a neutral color from your Tailwind CSS theme.",
      disabled: true,
    },
    {
      label: "Components",
      icon: "i-lucide-box",
      content:
        "You can customize components by using the `class` / `ui` props or in your app.config.ts.",
    },
  ],
};
const demo7 = {
  class: "px-4",
  trailingIcon: "i-lucide-arrow-down",
  items: [
    {
      label: "Icons",
      icon: "i-lucide-smile",
      content: "You have nothing to do, @nuxt/icon will handle it automatically.",
      trailingIcon: "i-lucide-plus",
    },
    {
      label: "Colors",
      icon: "i-lucide-swatch-book",
      content: "Choose a primary and a neutral color from your Tailwind CSS theme.",
    },
    {
      label: "Components",
      icon: "i-lucide-box",
      content:
        "You can customize components by using the `class` / `ui` props or in your app.config.ts.",
    },
  ],
};
const demo8 = { class: "px-4" };
const demo9 = { class: "px-4" };
const demo10 = { class: "px-4" };
const demo11 = { class: "px-4" };
</script>
<template>
  <DocsPage slug="accordion">
    <DocsSection title="Usage">
      <DocsDemo theme="accordion" :props="demo1" v-slot="{ props }">
        <UAccordion v-bind="props"></UAccordion>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Items">
      <DocsDemo theme="accordion" :props="demo2" v-slot="{ props }">
        <UAccordion v-bind="props"></UAccordion>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Multiple">
      <DocsDemo theme="accordion" :props="demo3" v-slot="{ props }">
        <UAccordion v-bind="props"></UAccordion>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Collapsible">
      <DocsDemo theme="accordion" :props="demo4" v-slot="{ props }">
        <UAccordion v-bind="props"></UAccordion>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Unmount">
      <DocsDemo
        theme="accordion"
        :props="demo5"
        :controls="[{ key: 'unmountOnHide', label: 'unmountOnHide' }]"
        v-slot="{ props }"
      >
        <UAccordion v-bind="props"></UAccordion>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Disabled">
      <DocsDemo
        theme="accordion"
        :props="demo6"
        :controls="[{ key: 'disabled', label: 'disabled' }]"
        v-slot="{ props }"
      >
        <UAccordion v-bind="props"></UAccordion>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Trailing Icon">
      <DocsDemo
        theme="accordion"
        :props="demo7"
        :controls="[{ key: 'trailingIcon', label: 'trailingIcon' }]"
        v-slot="{ props }"
      >
        <UAccordion v-bind="props"></UAccordion>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Control active item(s)">
      <DocsDemo :props="demo8" v-slot="{ props }">
        <AccordionModelValueExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With drag and drop">
      <DocsDemo v-slot="{ props }">
        <AccordionDragAndDropExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With body slot">
      <DocsDemo :props="demo9" v-slot="{ props }">
        <AccordionBodySlotExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With content slot">
      <DocsDemo :props="demo10" v-slot="{ props }">
        <AccordionContentSlotExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With custom slot">
      <DocsDemo :props="demo11" v-slot="{ props }">
        <AccordionCustomSlotExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With markdown content">
      <DocsDemo frame-class="px-8" v-slot="{ props }">
        <AccordionMarkdownExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
