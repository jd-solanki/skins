<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
const demo1 = { modelValue: 50 };
const demo2 = { modelValue: 3, max: 4 };
const demo3 = {
  modelValue: 3,
  max: ["Waiting...", "Cloning...", "Migrating...", "Deploying...", "Done!"],
};
const demo4 = { modelValue: 50, status: true };
const demo5 = { modelValue: null };
const demo6 = { animation: "swing" };
const demo7 = { orientation: "vertical", class: "h-48" };
const demo8 = { color: "neutral" };
const demo9 = { size: "xl" };
const demo10 = { inverted: true, modelValue: 25 };
</script>
<template>
  <DocsPage slug="progress">
    <DocsSection title="Usage">
      <DocsDemo
        theme="progress"
        :props="demo1"
        :controls="[{ key: 'modelValue', label: 'modelValue' }]"
        v-slot="{ props }"
      >
        <UProgress v-bind="props"></UProgress>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Max">
      <DocsDemo
        theme="progress"
        :props="demo2"
        :controls="[
          { key: 'modelValue', label: 'modelValue' },
          { key: 'max', label: 'max' },
        ]"
        v-slot="{ props }"
      >
        <UProgress v-bind="props"></UProgress>
      </DocsDemo>
      <DocsDemo
        theme="progress"
        :props="demo3"
        :controls="[{ key: 'modelValue', label: 'modelValue' }]"
        v-slot="{ props }"
      >
        <UProgress v-bind="props"></UProgress>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Status">
      <DocsDemo
        theme="progress"
        :props="demo4"
        :controls="[
          { key: 'modelValue', label: 'modelValue' },
          { key: 'status', label: 'status' },
        ]"
        v-slot="{ props }"
      >
        <UProgress v-bind="props"></UProgress>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Indeterminate">
      <DocsDemo
        theme="progress"
        :props="demo5"
        :controls="[{ key: 'modelValue', label: 'modelValue' }]"
        v-slot="{ props }"
      >
        <UProgress v-bind="props"></UProgress>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Animation">
      <DocsDemo
        theme="progress"
        :props="demo6"
        :controls="[{ key: 'animation', label: 'animation' }]"
        v-slot="{ props }"
      >
        <UProgress v-bind="props"></UProgress>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Orientation">
      <DocsDemo
        theme="progress"
        :props="demo7"
        :controls="[{ key: 'orientation', label: 'orientation' }]"
        v-slot="{ props }"
      >
        <UProgress v-bind="props"></UProgress>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Color">
      <DocsDemo
        theme="progress"
        :props="demo8"
        :controls="[{ key: 'color', label: 'color' }]"
        v-slot="{ props }"
      >
        <UProgress v-bind="props"></UProgress>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Size">
      <DocsDemo
        theme="progress"
        :props="demo9"
        :controls="[{ key: 'size', label: 'size' }]"
        v-slot="{ props }"
      >
        <UProgress v-bind="props"></UProgress>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Inverted">
      <DocsDemo
        theme="progress"
        :props="demo10"
        :controls="[
          { key: 'inverted', label: 'inverted' },
          { key: 'modelValue', label: 'modelValue' },
        ]"
        v-slot="{ props }"
      >
        <UProgress v-bind="props"></UProgress>
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
