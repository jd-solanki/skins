<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import BreadcrumbCustomSlotExample from "~/docs/examples/breadcrumb/BreadcrumbCustomSlotExample.vue";
import BreadcrumbSeparatorSlotExample from "~/docs/examples/breadcrumb/BreadcrumbSeparatorSlotExample.vue";
const demo1 = {
  items: [
    { label: "Docs", icon: "i-lucide-book-open", to: "/docs" },
    { label: "Components", icon: "i-lucide-box", to: "/docs/components" },
    { label: "Breadcrumb", icon: "i-lucide-link", to: "/docs/components/breadcrumb" },
  ],
};
const demo2 = {
  items: [
    { label: "Docs", icon: "i-lucide-book-open", to: "/docs" },
    { label: "Components", icon: "i-lucide-box", to: "/docs/components" },
    { label: "Breadcrumb", icon: "i-lucide-link", to: "/docs/components/breadcrumb" },
  ],
};
const demo3 = {
  separatorIcon: "i-lucide-arrow-right",
  items: [
    { label: "Docs", icon: "i-lucide-book-open", to: "/docs" },
    { label: "Components", icon: "i-lucide-box", to: "/docs/components" },
    { label: "Breadcrumb", icon: "i-lucide-link", to: "/docs/components/breadcrumb" },
  ],
};
const demo4 = {
  color: "secondary",
  items: [
    { label: "Docs", icon: "i-lucide-book-open", to: "/docs" },
    { label: "Components", icon: "i-lucide-box", to: "/docs/components" },
    { label: "Breadcrumb", icon: "i-lucide-link", to: "/docs/components/breadcrumb" },
  ],
};
</script>
<template>
  <DocsPage slug="breadcrumb">
    <DocsSection title="Usage">
      <DocsDemo theme="breadcrumb" :props="demo1" v-slot="{ props }">
        <UBreadcrumb v-bind="props"></UBreadcrumb>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Items">
      <DocsDemo theme="breadcrumb" :props="demo2" v-slot="{ props }">
        <UBreadcrumb v-bind="props"></UBreadcrumb>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Separator Icon">
      <DocsDemo
        theme="breadcrumb"
        :props="demo3"
        :controls="[{ key: 'separatorIcon', label: 'separatorIcon' }]"
        v-slot="{ props }"
      >
        <UBreadcrumb v-bind="props"></UBreadcrumb>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Color">
      <DocsDemo
        theme="breadcrumb"
        :props="demo4"
        :controls="[{ key: 'color', label: 'color' }]"
        v-slot="{ props }"
      >
        <UBreadcrumb v-bind="props"></UBreadcrumb>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With separator slot">
      <DocsDemo v-slot="{ props }">
        <BreadcrumbSeparatorSlotExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With custom slot">
      <DocsDemo v-slot="{ props }">
        <BreadcrumbCustomSlotExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
