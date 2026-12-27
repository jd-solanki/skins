<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
const demo1 = { modelValue: true, icon: "i-lucide-bold", "aria-label": "Toggle bold" };
const demo2 = { defaultValue: true, icon: "i-lucide-bold", "aria-label": "Toggle bold" };
const demo3 = { color: "neutral", activeColor: "neutral", defaultValue: true, label: "Bold" };
const demo4 = { variant: "outline", activeVariant: "subtle", defaultValue: true, label: "Bold" };
const demo5 = { disabled: true, label: "Bold" };
const demo6 = { label: "Bold", class: "data-[state=on]:ring data-[state=on]:ring-primary" };
</script>
<template>
  <DocsPage slug="toggle">
    <DocsSection title="Usage">
      <DocsDemo theme="toggle" :props="demo1" v-slot="{ props }">
        <UToggle v-bind="props"></UToggle>
      </DocsDemo>
      <DocsDemo theme="toggle" :props="demo2" v-slot="{ props }">
        <UToggle v-bind="props"></UToggle>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Color">
      <DocsDemo
        theme="toggle"
        :props="demo3"
        :controls="[
          {
            key: 'color',
            label: 'color',
            items: ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral'],
          },
          {
            key: 'activeColor',
            label: 'activeColor',
            items: ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral'],
          },
        ]"
        v-slot="{ props }"
      >
        <UToggle v-bind="props"></UToggle>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Variant">
      <DocsDemo
        theme="toggle"
        :props="demo4"
        :controls="[
          {
            key: 'variant',
            label: 'variant',
            items: ['solid', 'outline', 'soft', 'subtle', 'ghost', 'link'],
          },
          {
            key: 'activeVariant',
            label: 'activeVariant',
            items: ['solid', 'outline', 'soft', 'subtle', 'ghost', 'link'],
          },
        ]"
        v-slot="{ props }"
      >
        <UToggle v-bind="props"></UToggle>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Disabled">
      <DocsDemo
        theme="toggle"
        :props="demo5"
        :controls="[{ key: 'disabled', label: 'disabled' }]"
        v-slot="{ props }"
      >
        <UToggle v-bind="props"></UToggle>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Style the pressed state">
      <DocsDemo theme="toggle" :props="demo6" v-slot="{ props }">
        <UToggle v-bind="props"></UToggle>
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
