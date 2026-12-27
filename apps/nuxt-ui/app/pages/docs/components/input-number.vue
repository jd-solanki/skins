<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import InputNumberCurrencyExample from "~/docs/examples/input-number/InputNumberCurrencyExample.vue";
import InputNumberDecimalExample from "~/docs/examples/input-number/InputNumberDecimalExample.vue";
import InputNumberFormFieldExample from "~/docs/examples/input-number/InputNumberFormFieldExample.vue";
import InputNumberPercentageExample from "~/docs/examples/input-number/InputNumberPercentageExample.vue";
import InputNumberSlotsExample from "~/docs/examples/input-number/InputNumberSlotsExample.vue";
import InputNumberWithoutButtonsExample from "~/docs/examples/input-number/InputNumberWithoutButtonsExample.vue";
const demo1 = { modelValue: 5 };
const demo2 = { defaultValue: 5 };
const demo3 = { modelValue: 5, min: 0, max: 10 };
const demo4 = { modelValue: 5, step: 2 };
const demo5 = { startingValue: 18, placeholder: "Age" };
const demo6 = { modelValue: 5, min: 0, max: 10, allowInvalid: true };
const demo7 = { modelValue: 5, orientation: "vertical" };
const demo8 = { placeholder: "Enter a number" };
const demo9 = { modelValue: 5, color: "neutral", highlight: true };
const demo10 = { modelValue: 5, variant: "subtle", color: "neutral", highlight: false };
const demo11 = { modelValue: 5, size: "xl" };
const demo12 = { modelValue: 5, disabled: true };
const demo13 = {
  modelValue: 5,
  increment: { color: "neutral", variant: "solid", size: "xs" },
  decrement: { color: "neutral", variant: "solid", size: "xs" },
};
const demo14 = {
  modelValue: 5,
  incrementIcon: "i-lucide-arrow-right",
  decrementIcon: "i-lucide-arrow-left",
};
</script>
<template>
  <DocsPage slug="input-number">
    <DocsSection title="Usage">
      <DocsDemo theme="inputNumber" :props="demo1" v-slot="{ props }">
        <UInputNumber v-bind="props"></UInputNumber>
      </DocsDemo>
      <DocsDemo theme="inputNumber" :props="demo2" v-slot="{ props }">
        <UInputNumber v-bind="props"></UInputNumber>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Min / Max">
      <DocsDemo
        theme="inputNumber"
        :props="demo3"
        :controls="[
          { key: 'min', label: 'min' },
          { key: 'max', label: 'max' },
        ]"
        v-slot="{ props }"
      >
        <UInputNumber v-bind="props"></UInputNumber>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Step">
      <DocsDemo
        theme="inputNumber"
        :props="demo4"
        :controls="[{ key: 'step', label: 'step' }]"
        v-slot="{ props }"
      >
        <UInputNumber v-bind="props"></UInputNumber>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Starting Value">
      <DocsDemo
        theme="inputNumber"
        :props="demo5"
        :controls="[
          { key: 'startingValue', label: 'startingValue' },
          { key: 'placeholder', label: 'placeholder' },
        ]"
        v-slot="{ props }"
      >
        <UInputNumber v-bind="props"></UInputNumber>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Allow Invalid">
      <DocsDemo
        theme="inputNumber"
        :props="demo6"
        :controls="[
          { key: 'min', label: 'min' },
          { key: 'max', label: 'max' },
          { key: 'allowInvalid', label: 'allowInvalid' },
        ]"
        v-slot="{ props }"
      >
        <UInputNumber v-bind="props"></UInputNumber>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Orientation">
      <DocsDemo
        theme="inputNumber"
        :props="demo7"
        :controls="[{ key: 'orientation', label: 'orientation' }]"
        v-slot="{ props }"
      >
        <UInputNumber v-bind="props"></UInputNumber>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Placeholder">
      <DocsDemo
        theme="inputNumber"
        :props="demo8"
        :controls="[{ key: 'placeholder', label: 'placeholder' }]"
        v-slot="{ props }"
      >
        <UInputNumber v-bind="props"></UInputNumber>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Color">
      <DocsDemo
        theme="inputNumber"
        :props="demo9"
        :controls="[
          { key: 'color', label: 'color' },
          { key: 'highlight', label: 'highlight' },
        ]"
        v-slot="{ props }"
      >
        <UInputNumber v-bind="props"></UInputNumber>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Variant">
      <DocsDemo
        theme="inputNumber"
        :props="demo10"
        :controls="[
          { key: 'variant', label: 'variant' },
          { key: 'color', label: 'color' },
          { key: 'highlight', label: 'highlight' },
        ]"
        v-slot="{ props }"
      >
        <UInputNumber v-bind="props"></UInputNumber>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Size">
      <DocsDemo
        theme="inputNumber"
        :props="demo11"
        :controls="[{ key: 'size', label: 'size' }]"
        v-slot="{ props }"
      >
        <UInputNumber v-bind="props"></UInputNumber>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Disabled">
      <DocsDemo
        theme="inputNumber"
        :props="demo12"
        :controls="[{ key: 'disabled', label: 'disabled' }]"
        v-slot="{ props }"
      >
        <UInputNumber v-bind="props"></UInputNumber>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Increment / Decrement">
      <DocsDemo theme="inputNumber" :props="demo13" v-slot="{ props }">
        <UInputNumber v-bind="props"></UInputNumber>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Increment / Decrement Icons">
      <DocsDemo
        theme="inputNumber"
        :props="demo14"
        :controls="[
          { key: 'incrementIcon', label: 'incrementIcon' },
          { key: 'decrementIcon', label: 'decrementIcon' },
        ]"
        v-slot="{ props }"
      >
        <UInputNumber v-bind="props"></UInputNumber>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With decimal format">
      <DocsDemo v-slot="{ props }">
        <InputNumberDecimalExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With percentage format">
      <DocsDemo v-slot="{ props }">
        <InputNumberPercentageExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With currency format">
      <DocsDemo v-slot="{ props }">
        <InputNumberCurrencyExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Without buttons">
      <DocsDemo v-slot="{ props }">
        <InputNumberWithoutButtonsExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Within a FormField">
      <DocsDemo v-slot="{ props }">
        <InputNumberFormFieldExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With slots">
      <DocsDemo v-slot="{ props }">
        <InputNumberSlotsExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
