<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
const demo1 = { title: "Heads up!" };
const demo2 = {
  title: "Heads up!",
  description: "You can change the primary color in your app config.",
};
const demo3 = {
  title: "Heads up!",
  description: "You can change the primary color in your app config.",
  icon: "i-lucide-terminal",
};
const demo4 = {
  title: "Heads up!",
  description: "You can change the primary color in your app config.",
  "avatar.src": "https://github.com/nuxt.png",
};
const demo5 = {
  color: "neutral",
  title: "Heads up!",
  description: "You can change the primary color in your app config.",
  icon: "i-lucide-terminal",
};
const demo6 = {
  color: "neutral",
  variant: "subtle",
  title: "Heads up!",
  description: "You can change the primary color in your app config.",
  icon: "i-lucide-terminal",
};
const demo7 = {
  title: "Heads up!",
  description: "You can change the primary color in your app config.",
  color: "neutral",
  variant: "outline",
  close: true,
};
const demo8 = {
  title: "Heads up!",
  description: "You can change the primary color in your app config.",
  color: "neutral",
  variant: "outline",
  close: { color: "primary", variant: "outline", class: "rounded-full" },
};
const demo9 = {
  title: "Heads up!",
  description: "You can change the primary color in your app config.",
  color: "neutral",
  variant: "outline",
  close: true,
  closeIcon: "i-lucide-arrow-right",
};
const demo10 = {
  title: "Heads up!",
  description: "You can change the primary color in your app config.",
  color: "neutral",
  variant: "outline",
  actions: [{ label: "Action 1" }, { label: "Action 2", color: "neutral", variant: "subtle" }],
};
const demo11 = {
  title: "Heads up!",
  description: "You can change the primary color in your app config.",
  color: "neutral",
  variant: "outline",
  orientation: "horizontal",
  actions: [{ label: "Action 1" }, { label: "Action 2", color: "neutral", variant: "subtle" }],
};
const demo12 = {
  title: "Heads up!",
  description: "You can change the primary color in your app config.",
  class: "rounded-none",
};
const demo13 = {
  title: "Heads up!",
  description: "You can change the primary color in your app config.",
  icon: "i-lucide-rocket",
  ui: { icon: "size-11" },
};
</script>
<template>
  <DocsPage slug="alert">
    <DocsSection title="Title">
      <DocsDemo
        theme="alert"
        :props="demo1"
        :controls="[{ key: 'title', label: 'title' }]"
        v-slot="{ props }"
      >
        <UAlert v-bind="props"></UAlert>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Description">
      <DocsDemo
        theme="alert"
        :props="demo2"
        :controls="[
          { key: 'title', label: 'title' },
          { key: 'description', label: 'description' },
        ]"
        v-slot="{ props }"
      >
        <UAlert v-bind="props"></UAlert>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Icon">
      <DocsDemo
        theme="alert"
        :props="demo3"
        :controls="[{ key: 'icon', label: 'icon' }]"
        v-slot="{ props }"
      >
        <UAlert v-bind="props"></UAlert>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Avatar">
      <DocsDemo
        theme="alert"
        :props="demo4"
        :controls="[{ key: 'avatar.src', label: 'avatar.src' }]"
        v-slot="{ props }"
      >
        <UAlert v-bind="props"></UAlert>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Color">
      <DocsDemo
        theme="alert"
        :props="demo5"
        :controls="[{ key: 'color', label: 'color' }]"
        v-slot="{ props }"
      >
        <UAlert v-bind="props"></UAlert>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Variant">
      <DocsDemo
        theme="alert"
        :props="demo6"
        :controls="[
          { key: 'color', label: 'color' },
          { key: 'variant', label: 'variant' },
        ]"
        v-slot="{ props }"
      >
        <UAlert v-bind="props"></UAlert>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Close">
      <DocsDemo theme="alert" :props="demo7" v-slot="{ props }">
        <UAlert v-bind="props"></UAlert>
      </DocsDemo>
      <DocsDemo
        theme="alert"
        :props="demo8"
        :controls="[{ key: 'close.class', label: 'close.class' }]"
        v-slot="{ props }"
      >
        <UAlert v-bind="props"></UAlert>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Close Icon">
      <DocsDemo
        theme="alert"
        :props="demo9"
        :controls="[{ key: 'closeIcon', label: 'closeIcon' }]"
        v-slot="{ props }"
      >
        <UAlert v-bind="props"></UAlert>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Actions">
      <DocsDemo
        theme="alert"
        :props="demo10"
        :controls="[{ key: 'description', label: 'description' }]"
        v-slot="{ props }"
      >
        <UAlert v-bind="props"></UAlert>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Orientation">
      <DocsDemo
        theme="alert"
        :props="demo11"
        :controls="[
          { key: 'description', label: 'description' },
          { key: 'orientation', label: 'orientation' },
        ]"
        v-slot="{ props }"
      >
        <UAlert v-bind="props"></UAlert>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="class prop">
      <DocsDemo
        theme="alert"
        :props="demo12"
        :controls="[{ key: 'class', label: 'class' }]"
        v-slot="{ props }"
      >
        <UAlert v-bind="props"></UAlert>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="ui prop">
      <DocsDemo theme="alert" :props="demo13" v-slot="{ props }">
        <UAlert v-bind="props"></UAlert>
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
