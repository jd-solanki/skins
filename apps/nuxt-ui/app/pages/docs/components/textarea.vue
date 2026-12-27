<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
const demo1 = { modelValue: "" };
const demo2 = { rows: 12 };
const demo3 = { placeholder: "Type something..." };
const demo4 = {
  modelValue: "This is a long text that will autoresize the height of the Textarea.",
  autoresize: true,
};
const demo5 = {
  modelValue:
    "This is a long text that will autoresize the height of the Textarea with a maximum of 4 rows.",
  maxrows: 4,
  autoresize: true,
};
const demo6 = { color: "neutral", highlight: true, placeholder: "Type something..." };
const demo7 = {
  color: "neutral",
  variant: "subtle",
  highlight: false,
  placeholder: "Type something...",
};
const demo8 = { size: "xl", placeholder: "Type something..." };
const demo9 = {
  icon: "i-lucide-search",
  size: "md",
  variant: "outline",
  placeholder: "Search...",
  rows: 1,
};
const demo10 = {
  trailingIcon: "i-lucide-at-sign",
  placeholder: "Enter your email",
  size: "md",
  rows: 1,
};
const demo11 = {
  avatar: { src: "https://github.com/nuxt.png", loading: "lazy" },
  size: "md",
  variant: "outline",
  placeholder: "Search...",
  rows: 1,
};
const demo12 = { loading: true, trailing: false, placeholder: "Search...", rows: 1 };
const demo13 = { loading: true, loadingIcon: "i-lucide-loader", placeholder: "Search...", rows: 1 };
const demo14 = { disabled: true, placeholder: "Type something..." };
</script>
<template>
  <DocsPage slug="textarea">
    <DocsSection title="Usage">
      <DocsDemo theme="textarea" :props="demo1" v-slot="{ props }">
        <UTextarea v-bind="props"></UTextarea>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Rows">
      <DocsDemo
        theme="textarea"
        :props="demo2"
        :controls="[{ key: 'rows', label: 'rows' }]"
        v-slot="{ props }"
      >
        <UTextarea v-bind="props"></UTextarea>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Placeholder">
      <DocsDemo
        theme="textarea"
        :props="demo3"
        :controls="[{ key: 'placeholder', label: 'placeholder' }]"
        v-slot="{ props }"
      >
        <UTextarea v-bind="props"></UTextarea>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Autoresize">
      <DocsDemo
        theme="textarea"
        :props="demo4"
        :controls="[{ key: 'autoresize', label: 'autoresize' }]"
        v-slot="{ props }"
      >
        <UTextarea v-bind="props"></UTextarea>
      </DocsDemo>
      <DocsDemo
        theme="textarea"
        :props="demo5"
        :controls="[
          { key: 'maxrows', label: 'maxrows' },
          { key: 'autoresize', label: 'autoresize' },
        ]"
        v-slot="{ props }"
      >
        <UTextarea v-bind="props"></UTextarea>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Color">
      <DocsDemo
        theme="textarea"
        :props="demo6"
        :controls="[
          { key: 'color', label: 'color' },
          { key: 'highlight', label: 'highlight' },
        ]"
        v-slot="{ props }"
      >
        <UTextarea v-bind="props"></UTextarea>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Variant">
      <DocsDemo
        theme="textarea"
        :props="demo7"
        :controls="[
          { key: 'color', label: 'color' },
          { key: 'variant', label: 'variant' },
          { key: 'highlight', label: 'highlight' },
        ]"
        v-slot="{ props }"
      >
        <UTextarea v-bind="props"></UTextarea>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Size">
      <DocsDemo
        theme="textarea"
        :props="demo8"
        :controls="[{ key: 'size', label: 'size' }]"
        v-slot="{ props }"
      >
        <UTextarea v-bind="props"></UTextarea>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Icon">
      <DocsDemo
        theme="textarea"
        :props="demo9"
        :controls="[
          { key: 'icon', label: 'icon' },
          { key: 'size', label: 'size' },
          { key: 'variant', label: 'variant' },
          { key: 'rows', label: 'rows' },
        ]"
        v-slot="{ props }"
      >
        <UTextarea v-bind="props"></UTextarea>
      </DocsDemo>
      <DocsDemo
        theme="textarea"
        :props="demo10"
        :controls="[
          { key: 'trailingIcon', label: 'trailingIcon' },
          { key: 'size', label: 'size' },
          { key: 'rows', label: 'rows' },
        ]"
        v-slot="{ props }"
      >
        <UTextarea v-bind="props"></UTextarea>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Avatar">
      <DocsDemo
        theme="textarea"
        :props="demo11"
        :controls="[
          { key: 'avatar.src', label: 'avatar.src' },
          { key: 'size', label: 'size' },
          { key: 'variant', label: 'variant' },
          { key: 'rows', label: 'rows' },
        ]"
        v-slot="{ props }"
      >
        <UTextarea v-bind="props"></UTextarea>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Loading">
      <DocsDemo
        theme="textarea"
        :props="demo12"
        :controls="[
          { key: 'loading', label: 'loading' },
          { key: 'trailing', label: 'trailing' },
          { key: 'rows', label: 'rows' },
        ]"
        v-slot="{ props }"
      >
        <UTextarea v-bind="props"></UTextarea>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Loading Icon">
      <DocsDemo
        theme="textarea"
        :props="demo13"
        :controls="[
          { key: 'loading', label: 'loading' },
          { key: 'loadingIcon', label: 'loadingIcon' },
          { key: 'rows', label: 'rows' },
        ]"
        v-slot="{ props }"
      >
        <UTextarea v-bind="props"></UTextarea>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Disabled">
      <DocsDemo
        theme="textarea"
        :props="demo14"
        :controls="[{ key: 'disabled', label: 'disabled' }]"
        v-slot="{ props }"
      >
        <UTextarea v-bind="props"></UTextarea>
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
