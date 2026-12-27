<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import PinInputSeparatorSlotExample from "~/docs/examples/pin-input/PinInputSeparatorSlotExample.vue";
const demo1 = { modelValue: [] };
const demo2 = { defaultValue: ["1", "2", "3"] };
const demo3 = { type: "number" };
const demo4 = { mask: true, defaultValue: ["1", "2", "3", "4", "5"] };
const demo5 = { otp: true };
const demo6 = { placeholder: "○" };
const demo7 = { length: 6, placeholder: "○" };
const demo8 = { length: 6, separator: 3, placeholder: "○" };
const demo9 = { length: 7, separator: [3, 4], placeholder: "○" };
const demo10 = { color: "neutral", highlight: true, placeholder: "○" };
const demo11 = { color: "neutral", variant: "subtle", highlight: false, placeholder: "○" };
const demo12 = { size: "xl", placeholder: "○" };
const demo13 = { disabled: true, placeholder: "○" };
</script>
<template>
  <DocsPage slug="pin-input">
    <DocsSection title="Usage">
      <DocsDemo theme="pinInput" :props="demo1" v-slot="{ props }">
        <UPinInput v-bind="props"></UPinInput>
      </DocsDemo>
      <DocsDemo theme="pinInput" :props="demo2" v-slot="{ props }">
        <UPinInput v-bind="props"></UPinInput>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Type">
      <DocsDemo
        theme="pinInput"
        :props="demo3"
        :controls="[{ key: 'type', label: 'type', items: ['text', 'number'] }]"
        v-slot="{ props }"
      >
        <UPinInput v-bind="props"></UPinInput>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Mask">
      <DocsDemo
        theme="pinInput"
        :props="demo4"
        :controls="[{ key: 'mask', label: 'mask' }]"
        v-slot="{ props }"
      >
        <UPinInput v-bind="props"></UPinInput>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="OTP">
      <DocsDemo
        theme="pinInput"
        :props="demo5"
        :controls="[{ key: 'otp', label: 'otp' }]"
        v-slot="{ props }"
      >
        <UPinInput v-bind="props"></UPinInput>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Placeholder">
      <DocsDemo
        theme="pinInput"
        :props="demo6"
        :controls="[{ key: 'placeholder', label: 'placeholder' }]"
        v-slot="{ props }"
      >
        <UPinInput v-bind="props"></UPinInput>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Length">
      <DocsDemo
        theme="pinInput"
        :props="demo7"
        :controls="[{ key: 'length', label: 'length' }]"
        v-slot="{ props }"
      >
        <UPinInput v-bind="props"></UPinInput>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Separator">
      <DocsDemo
        theme="pinInput"
        :props="demo8"
        :controls="[
          { key: 'length', label: 'length' },
          { key: 'separator', label: 'separator' },
        ]"
        v-slot="{ props }"
      >
        <UPinInput v-bind="props"></UPinInput>
      </DocsDemo>
      <DocsDemo theme="pinInput" :props="demo9" v-slot="{ props }">
        <UPinInput v-bind="props"></UPinInput>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Color">
      <DocsDemo
        theme="pinInput"
        :props="demo10"
        :controls="[
          { key: 'color', label: 'color' },
          { key: 'highlight', label: 'highlight' },
        ]"
        v-slot="{ props }"
      >
        <UPinInput v-bind="props"></UPinInput>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Variant">
      <DocsDemo
        theme="pinInput"
        :props="demo11"
        :controls="[
          { key: 'color', label: 'color' },
          { key: 'variant', label: 'variant' },
          { key: 'highlight', label: 'highlight' },
        ]"
        v-slot="{ props }"
      >
        <UPinInput v-bind="props"></UPinInput>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Size">
      <DocsDemo
        theme="pinInput"
        :props="demo12"
        :controls="[{ key: 'size', label: 'size' }]"
        v-slot="{ props }"
      >
        <UPinInput v-bind="props"></UPinInput>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Disabled">
      <DocsDemo
        theme="pinInput"
        :props="demo13"
        :controls="[{ key: 'disabled', label: 'disabled' }]"
        v-slot="{ props }"
      >
        <UPinInput v-bind="props"></UPinInput>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With separator slot">
      <DocsDemo v-slot="{ props }">
        <PinInputSeparatorSlotExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
