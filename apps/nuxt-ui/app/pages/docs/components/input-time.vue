<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import InputTimeFormFieldExample from "~/docs/examples/input-time/InputTimeFormFieldExample.vue";
import { Time } from "@internationalized/date";
const demo1 = { modelValue: new Time(12, 30, 0) };
const demo2 = { defaultValue: new Time(9, 45, 0) };
const demo3 = { range: true, modelValue: { start: new Time(9, 0, 0), end: new Time(17, 30, 0) } };
const demo4 = { hourCycle: 24, defaultValue: new Time(16, 30, 0) };
const demo5 = { color: "neutral", highlight: true };
const demo6 = { variant: "subtle" };
const demo7 = { size: "xl" };
const demo8 = { icon: "i-lucide-clock" };
const demo9 = { range: true, separatorIcon: "i-lucide-arrow-right" };
const demo10 = {
  avatar: { src: "https://github.com/vuejs.png", loading: "lazy" },
  size: "md",
  variant: "outline",
};
const demo11 = { disabled: true };
</script>
<template>
  <DocsPage slug="input-time">
    <DocsSection title="Usage">
      <DocsDemo theme="inputTime" :props="demo1" v-slot="{ props }">
        <UInputTime v-bind="props"></UInputTime>
      </DocsDemo>
      <DocsDemo theme="inputTime" :props="demo2" v-slot="{ props }">
        <UInputTime v-bind="props"></UInputTime>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Range">
      <DocsDemo theme="inputTime" :props="demo3" v-slot="{ props }">
        <UInputTime v-bind="props"></UInputTime>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Hour Cycle">
      <DocsDemo theme="inputTime" :props="demo4" v-slot="{ props }">
        <UInputTime v-bind="props"></UInputTime>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Color">
      <DocsDemo
        theme="inputTime"
        :props="demo5"
        :controls="[
          { key: 'color', label: 'color' },
          { key: 'highlight', label: 'highlight' },
        ]"
        v-slot="{ props }"
      >
        <UInputTime v-bind="props"></UInputTime>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Variant">
      <DocsDemo
        theme="inputTime"
        :props="demo6"
        :controls="[{ key: 'variant', label: 'variant' }]"
        v-slot="{ props }"
      >
        <UInputTime v-bind="props"></UInputTime>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Size">
      <DocsDemo
        theme="inputTime"
        :props="demo7"
        :controls="[{ key: 'size', label: 'size' }]"
        v-slot="{ props }"
      >
        <UInputTime v-bind="props"></UInputTime>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Icon">
      <DocsDemo
        theme="inputTime"
        :props="demo8"
        :controls="[{ key: 'icon', label: 'icon' }]"
        v-slot="{ props }"
      >
        <UInputTime v-bind="props"></UInputTime>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Separator Icon">
      <DocsDemo
        theme="inputTime"
        :props="demo9"
        :controls="[{ key: 'separatorIcon', label: 'separatorIcon' }]"
        v-slot="{ props }"
      >
        <UInputTime v-bind="props"></UInputTime>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Avatar">
      <DocsDemo
        theme="inputTime"
        :props="demo10"
        :controls="[
          { key: 'avatar.src', label: 'avatar.src' },
          { key: 'size', label: 'size' },
          { key: 'variant', label: 'variant' },
        ]"
        v-slot="{ props }"
      >
        <UInputTime v-bind="props"></UInputTime>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Disabled">
      <DocsDemo
        theme="inputTime"
        :props="demo11"
        :controls="[{ key: 'disabled', label: 'disabled' }]"
        v-slot="{ props }"
      >
        <UInputTime v-bind="props"></UInputTime>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Within a FormField">
      <DocsDemo v-slot="{ props }">
        <InputTimeFormFieldExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
