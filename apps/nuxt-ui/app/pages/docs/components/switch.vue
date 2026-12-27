<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
const demo1 = { modelValue: true };
const demo2 = { defaultValue: true };
const demo3 = { label: "Check me" };
const demo4 = { required: true, label: "Check me" };
const demo5 = { label: "Check me", description: "This is a checkbox." };
const demo6 = {
  uncheckedIcon: "i-lucide-x",
  checkedIcon: "i-lucide-check",
  defaultValue: true,
  label: "Check me",
};
const demo7 = { loading: true, defaultValue: true, label: "Check me" };
const demo8 = {
  loading: true,
  loadingIcon: "i-lucide-loader",
  defaultValue: true,
  label: "Check me",
};
const demo9 = { color: "neutral", defaultValue: true, label: "Check me" };
const demo10 = { size: "xl", defaultValue: true, label: "Check me" };
const demo11 = { disabled: true, label: "Check me" };
</script>
<template>
  <DocsPage slug="switch">
    <DocsSection title="Usage">
      <DocsDemo theme="switch" :props="demo1" v-slot="{ props }">
        <USwitch v-bind="props"></USwitch>
      </DocsDemo>
      <DocsDemo theme="switch" :props="demo2" v-slot="{ props }">
        <USwitch v-bind="props"></USwitch>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Label">
      <DocsDemo
        theme="switch"
        :props="demo3"
        :controls="[{ key: 'label', label: 'label' }]"
        v-slot="{ props }"
      >
        <USwitch v-bind="props"></USwitch>
      </DocsDemo>
      <DocsDemo
        theme="switch"
        :props="demo4"
        :controls="[{ key: 'required', label: 'required' }]"
        v-slot="{ props }"
      >
        <USwitch v-bind="props"></USwitch>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Description">
      <DocsDemo
        theme="switch"
        :props="demo5"
        :controls="[{ key: 'description', label: 'description' }]"
        v-slot="{ props }"
      >
        <USwitch v-bind="props"></USwitch>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Icon">
      <DocsDemo
        theme="switch"
        :props="demo6"
        :controls="[
          { key: 'uncheckedIcon', label: 'uncheckedIcon' },
          { key: 'checkedIcon', label: 'checkedIcon' },
        ]"
        v-slot="{ props }"
      >
        <USwitch v-bind="props"></USwitch>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Loading">
      <DocsDemo
        theme="switch"
        :props="demo7"
        :controls="[{ key: 'loading', label: 'loading' }]"
        v-slot="{ props }"
      >
        <USwitch v-bind="props"></USwitch>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Loading Icon">
      <DocsDemo
        theme="switch"
        :props="demo8"
        :controls="[
          { key: 'loading', label: 'loading' },
          { key: 'loadingIcon', label: 'loadingIcon' },
        ]"
        v-slot="{ props }"
      >
        <USwitch v-bind="props"></USwitch>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Color">
      <DocsDemo
        theme="switch"
        :props="demo9"
        :controls="[{ key: 'color', label: 'color' }]"
        v-slot="{ props }"
      >
        <USwitch v-bind="props"></USwitch>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Size">
      <DocsDemo
        theme="switch"
        :props="demo10"
        :controls="[{ key: 'size', label: 'size' }]"
        v-slot="{ props }"
      >
        <USwitch v-bind="props"></USwitch>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Disabled">
      <DocsDemo
        theme="switch"
        :props="demo11"
        :controls="[{ key: 'disabled', label: 'disabled' }]"
        v-slot="{ props }"
      >
        <USwitch v-bind="props"></USwitch>
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
