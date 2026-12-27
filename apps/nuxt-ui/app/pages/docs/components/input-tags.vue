<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import InputTagsFormFieldExample from "~/docs/examples/input-tags/InputTagsFormFieldExample.vue";
const demo1 = { modelValue: ["Vue"] };
const demo2 = { defaultValue: ["Vue"] };
const demo3 = { placeholder: "Enter tags..." };
const demo4 = { maxLength: 4 };
const demo5 = { modelValue: ["Vue"], color: "neutral", highlight: true };
const demo6 = { modelValue: ["Vue"], variant: "subtle", color: "neutral", highlight: false };
const demo7 = { modelValue: ["Vue"], size: "xl" };
const demo8 = { modelValue: ["Vue"], icon: "i-lucide-search", size: "md", variant: "outline" };
const demo9 = {
  modelValue: ["Vue"],
  avatar: { src: "https://github.com/vuejs.png", loading: "lazy" },
  size: "md",
  variant: "outline",
};
const demo10 = { modelValue: ["Vue"], deleteIcon: "i-lucide-trash" };
const demo11 = { modelValue: ["Vue"], loading: true, trailing: false };
const demo12 = { modelValue: ["Vue"], loading: true, loadingIcon: "i-lucide-loader" };
const demo13 = { modelValue: ["Vue"], disabled: true };
</script>
<template>
  <DocsPage slug="input-tags">
    <DocsSection title="Usage">
      <DocsDemo theme="inputTags" :props="demo1" v-slot="{ props }">
        <UInputTags v-bind="props"></UInputTags>
      </DocsDemo>
      <DocsDemo theme="inputTags" :props="demo2" v-slot="{ props }">
        <UInputTags v-bind="props"></UInputTags>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Placeholder">
      <DocsDemo
        theme="inputTags"
        :props="demo3"
        :controls="[{ key: 'placeholder', label: 'placeholder' }]"
        v-slot="{ props }"
      >
        <UInputTags v-bind="props"></UInputTags>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Max Length">
      <DocsDemo
        theme="inputTags"
        :props="demo4"
        :controls="[{ key: 'maxLength', label: 'maxLength' }]"
        v-slot="{ props }"
      >
        <UInputTags v-bind="props"></UInputTags>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Color">
      <DocsDemo
        theme="inputTags"
        :props="demo5"
        :controls="[
          { key: 'color', label: 'color' },
          { key: 'highlight', label: 'highlight' },
        ]"
        v-slot="{ props }"
      >
        <UInputTags v-bind="props"></UInputTags>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Variants">
      <DocsDemo
        theme="inputTags"
        :props="demo6"
        :controls="[
          { key: 'variant', label: 'variant' },
          { key: 'color', label: 'color' },
          { key: 'highlight', label: 'highlight' },
        ]"
        v-slot="{ props }"
      >
        <UInputTags v-bind="props"></UInputTags>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Sizes">
      <DocsDemo
        theme="inputTags"
        :props="demo7"
        :controls="[{ key: 'size', label: 'size' }]"
        v-slot="{ props }"
      >
        <UInputTags v-bind="props"></UInputTags>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Icon">
      <DocsDemo
        theme="inputTags"
        :props="demo8"
        :controls="[
          { key: 'icon', label: 'icon' },
          { key: 'size', label: 'size' },
          { key: 'variant', label: 'variant' },
        ]"
        v-slot="{ props }"
      >
        <UInputTags v-bind="props"></UInputTags>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Avatar">
      <DocsDemo
        theme="inputTags"
        :props="demo9"
        :controls="[
          { key: 'avatar.src', label: 'avatar.src' },
          { key: 'size', label: 'size' },
          { key: 'variant', label: 'variant' },
        ]"
        v-slot="{ props }"
      >
        <UInputTags v-bind="props"></UInputTags>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Delete Icon">
      <DocsDemo
        theme="inputTags"
        :props="demo10"
        :controls="[{ key: 'deleteIcon', label: 'deleteIcon' }]"
        v-slot="{ props }"
      >
        <UInputTags v-bind="props"></UInputTags>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Loading">
      <DocsDemo
        theme="inputTags"
        :props="demo11"
        :controls="[
          { key: 'loading', label: 'loading' },
          { key: 'trailing', label: 'trailing' },
        ]"
        v-slot="{ props }"
      >
        <UInputTags v-bind="props"></UInputTags>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Loading Icon">
      <DocsDemo
        theme="inputTags"
        :props="demo12"
        :controls="[
          { key: 'loading', label: 'loading' },
          { key: 'loadingIcon', label: 'loadingIcon' },
        ]"
        v-slot="{ props }"
      >
        <UInputTags v-bind="props"></UInputTags>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Disabled">
      <DocsDemo
        theme="inputTags"
        :props="demo13"
        :controls="[{ key: 'disabled', label: 'disabled' }]"
        v-slot="{ props }"
      >
        <UInputTags v-bind="props"></UInputTags>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Within a FormField">
      <DocsDemo v-slot="{ props }">
        <InputTagsFormFieldExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
