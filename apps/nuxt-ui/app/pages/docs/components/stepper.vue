<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import StepperContentSlotExample from "~/docs/examples/stepper/StepperContentSlotExample.vue";
import StepperCustomSlotExample from "~/docs/examples/stepper/StepperCustomSlotExample.vue";
import StepperModelValueExample from "~/docs/examples/stepper/StepperModelValueExample.vue";
import StepperWithControlsExample from "~/docs/examples/stepper/StepperWithControlsExample.vue";
const demo1 = {
  items: [
    { title: "Address", description: "Add your address here", icon: "i-lucide-house" },
    {
      title: "Shipping",
      description: "Set your preferred shipping method",
      icon: "i-lucide-truck",
    },
    { title: "Checkout", description: "Confirm your order" },
  ],
  class: "w-full",
};
const demo2 = {
  items: [
    { title: "Address", description: "Add your address here", icon: "i-lucide-house" },
    {
      title: "Shipping",
      description: "Set your preferred shipping method",
      icon: "i-lucide-truck",
    },
    { title: "Checkout", description: "Confirm your order" },
  ],
  class: "w-full",
};
const demo3 = {
  color: "neutral",
  items: [
    { title: "Address", description: "Add your address here", icon: "i-lucide-house" },
    {
      title: "Shipping",
      description: "Set your preferred shipping method",
      icon: "i-lucide-truck",
    },
    { title: "Checkout", description: "Confirm your order" },
  ],
  class: "w-full",
};
const demo4 = {
  size: "xl",
  items: [
    { title: "Address", description: "Add your address here", icon: "i-lucide-house" },
    {
      title: "Shipping",
      description: "Set your preferred shipping method",
      icon: "i-lucide-truck",
    },
    { title: "Checkout", description: "Confirm your order" },
  ],
  class: "w-full",
};
const demo5 = {
  orientation: "vertical",
  items: [
    { title: "Address", description: "Add your address here", icon: "i-lucide-house" },
    {
      title: "Shipping",
      description: "Set your preferred shipping method",
      icon: "i-lucide-truck",
    },
    { title: "Checkout", description: "Confirm your order" },
  ],
  class: "w-full",
};
const demo6 = {
  disabled: true,
  items: [
    { title: "Address", description: "Add your address here", icon: "i-lucide-house" },
    {
      title: "Shipping",
      description: "Set your preferred shipping method",
      icon: "i-lucide-truck",
    },
    { title: "Checkout", description: "Confirm your order" },
  ],
};
</script>
<template>
  <DocsPage slug="stepper">
    <DocsSection title="Usage">
      <DocsDemo theme="stepper" :props="demo1" v-slot="{ props }">
        <UStepper v-bind="props"></UStepper>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Items">
      <DocsDemo theme="stepper" :props="demo2" v-slot="{ props }">
        <UStepper v-bind="props"></UStepper>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Color">
      <DocsDemo
        theme="stepper"
        :props="demo3"
        :controls="[{ key: 'color', label: 'color' }]"
        v-slot="{ props }"
      >
        <UStepper v-bind="props"></UStepper>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Size">
      <DocsDemo
        theme="stepper"
        :props="demo4"
        :controls="[{ key: 'size', label: 'size' }]"
        v-slot="{ props }"
      >
        <UStepper v-bind="props"></UStepper>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Orientation">
      <DocsDemo
        theme="stepper"
        :props="demo5"
        :controls="[{ key: 'orientation', label: 'orientation' }]"
        v-slot="{ props }"
      >
        <UStepper v-bind="props"></UStepper>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Disabled">
      <DocsDemo
        theme="stepper"
        :props="demo6"
        :controls="[{ key: 'disabled', label: 'disabled' }]"
        v-slot="{ props }"
      >
        <UStepper v-bind="props"></UStepper>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With controls">
      <DocsDemo v-slot="{ props }">
        <StepperWithControlsExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Control active item">
      <DocsDemo v-slot="{ props }">
        <StepperModelValueExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With content slot">
      <DocsDemo v-slot="{ props }">
        <StepperContentSlotExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With custom slot">
      <DocsDemo v-slot="{ props }">
        <StepperCustomSlotExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
