<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import ColorPickerChooserExample from "~/docs/examples/color-picker/ColorPickerChooserExample.vue";
const demo1 = { modelValue: "#00C16A" };
const demo2 = { defaultValue: "#00BCD4" };
const demo3 = { format: "rgb", modelValue: "rgb(0, 193, 106)" };
const demo4 = { format: "hsl", modelValue: "hsl(153, 100%, 37.8%)" };
const demo5 = { format: "cmyk", modelValue: "cmyk(100%, 0%, 45.08%, 24.31%)" };
const demo6 = { format: "lab", modelValue: "lab(68.88% -60.41% 32.55%)" };
const demo7 = { throttle: 100, modelValue: "#00C16A" };
const demo8 = { size: "xl" };
const demo9 = { disabled: true };
</script>
<template>
  <DocsPage slug="color-picker">
    <DocsSection title="Usage">
      <DocsDemo theme="colorPicker" :props="demo1" v-slot="{ props }">
        <UColorPicker v-bind="props"></UColorPicker>
      </DocsDemo>
      <DocsDemo theme="colorPicker" :props="demo2" v-slot="{ props }">
        <UColorPicker v-bind="props"></UColorPicker>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="RGB Format">
      <DocsDemo theme="colorPicker" :props="demo3" v-slot="{ props }">
        <UColorPicker v-bind="props"></UColorPicker>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="HSL Format">
      <DocsDemo theme="colorPicker" :props="demo4" v-slot="{ props }">
        <UColorPicker v-bind="props"></UColorPicker>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="CMYK Format">
      <DocsDemo theme="colorPicker" :props="demo5" v-slot="{ props }">
        <UColorPicker v-bind="props"></UColorPicker>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="CIELab Format">
      <DocsDemo theme="colorPicker" :props="demo6" v-slot="{ props }">
        <UColorPicker v-bind="props"></UColorPicker>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Throttle">
      <DocsDemo
        theme="colorPicker"
        :props="demo7"
        :controls="[{ key: 'throttle', label: 'throttle' }]"
        v-slot="{ props }"
      >
        <UColorPicker v-bind="props"></UColorPicker>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Size">
      <DocsDemo
        theme="colorPicker"
        :props="demo8"
        :controls="[{ key: 'size', label: 'size' }]"
        v-slot="{ props }"
      >
        <UColorPicker v-bind="props"></UColorPicker>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Disabled">
      <DocsDemo
        theme="colorPicker"
        :props="demo9"
        :controls="[{ key: 'disabled', label: 'disabled' }]"
        v-slot="{ props }"
      >
        <UColorPicker v-bind="props"></UColorPicker>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="As a color chooser">
      <DocsDemo v-slot="{ props }">
        <ColorPickerChooserExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
