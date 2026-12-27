<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
const demo1 = { modelValue: 3 };
const demo2 = { defaultValue: 3 };
const demo3 = { step: 0.5, defaultValue: 3.5 };
const demo4 = { length: 10, step: 0.5, defaultValue: 7.5 };
const demo5 = { clearable: true, defaultValue: 3 };
const demo6 = { hoverable: true, defaultValue: 3 };
const demo7 = { icon: "i-lucide-heart", defaultValue: 4 };
const demo8 = { emptyIcon: "i-lucide-circle", icon: "i-lucide-circle-check", defaultValue: 3 };
const demo9 = { color: "neutral", defaultValue: 4 };
const demo10 = { size: "xl", defaultValue: 4 };
const demo11 = { orientation: "vertical", defaultValue: 4 };
const demo12 = { disabled: true, defaultValue: 3 };
const demo13 = { readonly: true, defaultValue: 4.5 };
</script>
<template>
  <DocsPage slug="input-rating">
    <DocsSection title="Usage">
      <DocsDemo
        theme="inputRating"
        :props="demo1"
        :controls="[{ key: 'modelValue', label: 'modelValue' }]"
        v-slot="{ props }"
      >
        <UInputRating v-bind="props"></UInputRating>
      </DocsDemo>
      <DocsDemo theme="inputRating" :props="demo2" v-slot="{ props }">
        <UInputRating v-bind="props"></UInputRating>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Step">
      <DocsDemo
        theme="inputRating"
        :props="demo3"
        :controls="[{ key: 'step', label: 'step' }]"
        v-slot="{ props }"
      >
        <UInputRating v-bind="props"></UInputRating>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Length">
      <DocsDemo
        theme="inputRating"
        :props="demo4"
        :controls="[
          { key: 'length', label: 'length' },
          { key: 'step', label: 'step' },
        ]"
        v-slot="{ props }"
      >
        <UInputRating v-bind="props"></UInputRating>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Clearable">
      <DocsDemo
        theme="inputRating"
        :props="demo5"
        :controls="[{ key: 'clearable', label: 'clearable' }]"
        v-slot="{ props }"
      >
        <UInputRating v-bind="props"></UInputRating>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Hoverable">
      <DocsDemo
        theme="inputRating"
        :props="demo6"
        :controls="[{ key: 'hoverable', label: 'hoverable' }]"
        v-slot="{ props }"
      >
        <UInputRating v-bind="props"></UInputRating>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Icon">
      <DocsDemo
        theme="inputRating"
        :props="demo7"
        :controls="[{ key: 'icon', label: 'icon' }]"
        v-slot="{ props }"
      >
        <UInputRating v-bind="props"></UInputRating>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Empty Icon">
      <DocsDemo
        theme="inputRating"
        :props="demo8"
        :controls="[
          { key: 'emptyIcon', label: 'emptyIcon' },
          { key: 'icon', label: 'icon' },
        ]"
        v-slot="{ props }"
      >
        <UInputRating v-bind="props"></UInputRating>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Color">
      <DocsDemo
        theme="inputRating"
        :props="demo9"
        :controls="[{ key: 'color', label: 'color' }]"
        v-slot="{ props }"
      >
        <UInputRating v-bind="props"></UInputRating>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Size">
      <DocsDemo
        theme="inputRating"
        :props="demo10"
        :controls="[{ key: 'size', label: 'size', items: ['xs', 'sm', 'md', 'lg', 'xl'] }]"
        v-slot="{ props }"
      >
        <UInputRating v-bind="props"></UInputRating>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Orientation">
      <DocsDemo
        theme="inputRating"
        :props="demo11"
        :controls="[{ key: 'orientation', label: 'orientation' }]"
        v-slot="{ props }"
      >
        <UInputRating v-bind="props"></UInputRating>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Disabled">
      <DocsDemo
        theme="inputRating"
        :props="demo12"
        :controls="[{ key: 'disabled', label: 'disabled' }]"
        v-slot="{ props }"
      >
        <UInputRating v-bind="props"></UInputRating>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Readonly">
      <DocsDemo
        theme="inputRating"
        :props="demo13"
        :controls="[{ key: 'readonly', label: 'readonly' }]"
        v-slot="{ props }"
      >
        <UInputRating v-bind="props"></UInputRating>
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
