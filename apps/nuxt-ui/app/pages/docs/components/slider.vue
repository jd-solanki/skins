<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
const demo1 = { modelValue: 50 };
const demo2 = { defaultValue: 50 };
const demo3 = { min: 0, max: 50, defaultValue: 50 };
const demo4 = { step: 10, defaultValue: 50 };
const demo5 = { modelValue: [25, 75] };
const demo6 = { modelValue: [25, 50, 75], minStepsBetweenThumbs: 10 };
const demo7 = { orientation: "vertical", defaultValue: 50, class: "h-48" };
const demo8 = { color: "neutral", defaultValue: 50 };
const demo9 = { size: "xl", defaultValue: 50 };
const demo10 = { defaultValue: 50, tooltip: true };
const demo11 = { disabled: true, defaultValue: 50 };
const demo12 = { inverted: true, defaultValue: 25 };
</script>
<template>
  <DocsPage slug="slider">
    <DocsSection title="Usage">
      <DocsDemo
        theme="slider"
        :props="demo1"
        :controls="[{ key: 'modelValue', label: 'modelValue' }]"
        v-slot="{ props }"
      >
        <USlider v-bind="props"></USlider>
      </DocsDemo>
      <DocsDemo theme="slider" :props="demo2" v-slot="{ props }">
        <USlider v-bind="props"></USlider>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Min / Max">
      <DocsDemo
        theme="slider"
        :props="demo3"
        :controls="[
          { key: 'min', label: 'min' },
          { key: 'max', label: 'max' },
        ]"
        v-slot="{ props }"
      >
        <USlider v-bind="props"></USlider>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Step">
      <DocsDemo
        theme="slider"
        :props="demo4"
        :controls="[{ key: 'step', label: 'step' }]"
        v-slot="{ props }"
      >
        <USlider v-bind="props"></USlider>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Multiple">
      <DocsDemo theme="slider" :props="demo5" v-slot="{ props }">
        <USlider v-bind="props"></USlider>
      </DocsDemo>
      <DocsDemo
        theme="slider"
        :props="demo6"
        :controls="[{ key: 'minStepsBetweenThumbs', label: 'minStepsBetweenThumbs' }]"
        v-slot="{ props }"
      >
        <USlider v-bind="props"></USlider>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Orientation">
      <DocsDemo
        theme="slider"
        :props="demo7"
        :controls="[{ key: 'orientation', label: 'orientation' }]"
        v-slot="{ props }"
      >
        <USlider v-bind="props"></USlider>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Color">
      <DocsDemo
        theme="slider"
        :props="demo8"
        :controls="[{ key: 'color', label: 'color' }]"
        v-slot="{ props }"
      >
        <USlider v-bind="props"></USlider>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Size">
      <DocsDemo
        theme="slider"
        :props="demo9"
        :controls="[{ key: 'size', label: 'size' }]"
        v-slot="{ props }"
      >
        <USlider v-bind="props"></USlider>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Tooltip">
      <DocsDemo theme="slider" :props="demo10" v-slot="{ props }">
        <USlider v-bind="props"></USlider>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Disabled">
      <DocsDemo
        theme="slider"
        :props="demo11"
        :controls="[{ key: 'disabled', label: 'disabled' }]"
        v-slot="{ props }"
      >
        <USlider v-bind="props"></USlider>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Inverted">
      <DocsDemo
        theme="slider"
        :props="demo12"
        :controls="[{ key: 'inverted', label: 'inverted' }]"
        v-slot="{ props }"
      >
        <USlider v-bind="props"></USlider>
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
