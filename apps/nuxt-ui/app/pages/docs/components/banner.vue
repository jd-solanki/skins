<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
const demo1 = { title: "This is a banner with an important message." };
const demo2 = { icon: "i-lucide-info", title: "This is a banner with an icon." };
const demo3 = { color: "neutral", icon: "i-lucide-info", title: "This is a banner with an icon." };
const demo4 = {
  title: "This is a closable banner with a custom close icon.",
  closeIcon: "i-lucide-x-circle",
};
const demo5 = {
  title: "This is a banner with actions.",
  actions: [
    { label: "Action 1", variant: "outline" },
    { label: "Action 2", trailingIcon: "i-lucide-arrow-right" },
  ],
};
const demo6 = {
  to: "https://nuxtlabs.com/",
  target: "_blank",
  title: "NuxtLabs is joining Vercel!",
  color: "primary",
};
</script>
<template>
  <DocsPage slug="banner">
    <DocsSection title="Title">
      <DocsDemo
        theme="banner"
        :props="demo1"
        :controls="[{ key: 'title', label: 'title' }]"
        frame-class="!p-0"
        v-slot="{ props }"
      >
        <UBanner v-bind="props"></UBanner>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Icon">
      <DocsDemo
        theme="banner"
        :props="demo2"
        :controls="[{ key: 'icon', label: 'icon' }]"
        frame-class="!p-0"
        v-slot="{ props }"
      >
        <UBanner v-bind="props"></UBanner>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Color">
      <DocsDemo
        theme="banner"
        :props="demo3"
        :controls="[{ key: 'color', label: 'color' }]"
        frame-class="!p-0"
        v-slot="{ props }"
      >
        <UBanner v-bind="props"></UBanner>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Close">
      <DocsDemo frame-class="!p-0" v-slot="{ props }">
        <DocsFrame name="banner-example" :query="props" style="height: 48px" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Close Icon">
      <DocsDemo :props="demo4" frame-class="!p-0" v-slot="{ props }">
        <DocsFrame name="banner-example" :query="props" style="height: 48px" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Actions">
      <DocsDemo theme="banner" :props="demo5" frame-class="!p-0" v-slot="{ props }">
        <UBanner v-bind="props"></UBanner>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Link">
      <DocsDemo
        theme="banner"
        :props="demo6"
        :controls="[
          { key: 'to', label: 'to' },
          { key: 'color', label: 'color' },
        ]"
        frame-class="!p-0"
        overflow-hidden
        v-slot="{ props }"
      >
        <UBanner v-bind="props"></UBanner>
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
