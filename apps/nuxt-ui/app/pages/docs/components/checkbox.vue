<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
const demo1 = { modelValue: true };
const demo2 = { defaultValue: true };
const demo3 = { defaultValue: "indeterminate" };
const demo4 = { defaultValue: "indeterminate", indeterminateIcon: "i-lucide-plus" };
const demo5 = { label: "Check me" };
const demo6 = { required: true, label: "Check me" };
const demo7 = { label: "Check me", description: "This is a checkbox." };
const demo8 = { icon: "i-lucide-heart", defaultValue: true, label: "Check me" };
const demo9 = { color: "neutral", defaultValue: true, label: "Check me" };
const demo10 = { color: "primary", variant: "card", defaultValue: true, label: "Check me" };
const demo11 = { size: "xl", variant: "list", defaultValue: true, label: "Check me" };
const demo12 = {
  indicator: "hidden",
  variant: "card",
  icon: "i-lucide-heart",
  defaultValue: true,
  label: "Check me",
};
const demo13 = { disabled: true, label: "Check me" };
</script>
<template>
  <DocsPage slug="checkbox">
    <DocsSection title="Usage">
      <DocsDemo theme="checkbox" :props="demo1" v-slot="{ props }">
        <UCheckbox v-bind="props"></UCheckbox>
      </DocsDemo>
      <DocsDemo theme="checkbox" :props="demo2" v-slot="{ props }">
        <UCheckbox v-bind="props"></UCheckbox>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Indeterminate">
      <DocsDemo theme="checkbox" :props="demo3" v-slot="{ props }">
        <UCheckbox v-bind="props"></UCheckbox>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Indeterminate Icon">
      <DocsDemo
        theme="checkbox"
        :props="demo4"
        :controls="[{ key: 'indeterminateIcon', label: 'indeterminateIcon' }]"
        v-slot="{ props }"
      >
        <UCheckbox v-bind="props"></UCheckbox>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Label">
      <DocsDemo
        theme="checkbox"
        :props="demo5"
        :controls="[{ key: 'label', label: 'label' }]"
        v-slot="{ props }"
      >
        <UCheckbox v-bind="props"></UCheckbox>
      </DocsDemo>
      <DocsDemo
        theme="checkbox"
        :props="demo6"
        :controls="[{ key: 'required', label: 'required' }]"
        v-slot="{ props }"
      >
        <UCheckbox v-bind="props"></UCheckbox>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Description">
      <DocsDemo
        theme="checkbox"
        :props="demo7"
        :controls="[{ key: 'description', label: 'description' }]"
        v-slot="{ props }"
      >
        <UCheckbox v-bind="props"></UCheckbox>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Icon">
      <DocsDemo
        theme="checkbox"
        :props="demo8"
        :controls="[{ key: 'icon', label: 'icon' }]"
        v-slot="{ props }"
      >
        <UCheckbox v-bind="props"></UCheckbox>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Color">
      <DocsDemo
        theme="checkbox"
        :props="demo9"
        :controls="[{ key: 'color', label: 'color' }]"
        v-slot="{ props }"
      >
        <UCheckbox v-bind="props"></UCheckbox>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Variant">
      <DocsDemo
        theme="checkbox"
        :props="demo10"
        :controls="[
          { key: 'color', label: 'color' },
          { key: 'variant', label: 'variant' },
        ]"
        v-slot="{ props }"
      >
        <UCheckbox v-bind="props"></UCheckbox>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Size">
      <DocsDemo
        theme="checkbox"
        :props="demo11"
        :controls="[
          { key: 'size', label: 'size' },
          { key: 'variant', label: 'variant' },
        ]"
        v-slot="{ props }"
      >
        <UCheckbox v-bind="props"></UCheckbox>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Indicator">
      <DocsDemo
        theme="checkbox"
        :props="demo12"
        :controls="[
          { key: 'indicator', label: 'indicator' },
          { key: 'variant', label: 'variant' },
        ]"
        v-slot="{ props }"
      >
        <UCheckbox v-bind="props"></UCheckbox>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Disabled">
      <DocsDemo
        theme="checkbox"
        :props="demo13"
        :controls="[{ key: 'disabled', label: 'disabled' }]"
        v-slot="{ props }"
      >
        <UCheckbox v-bind="props"></UCheckbox>
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
