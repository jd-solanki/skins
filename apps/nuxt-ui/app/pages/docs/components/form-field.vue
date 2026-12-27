<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
const demo1 = { label: "Email" };
const demo2 = { label: "Email", required: true };
const demo3 = { label: "Email", description: "We'll never share your email with anyone else." };
const demo4 = { label: "Email", hint: "Optional" };
const demo5 = { label: "Email", help: "Please enter a valid email address." };
const demo6 = { label: "Email", error: "Please enter a valid email address." };
const demo7 = {
  label: "Email",
  description: "We'll never share your email with anyone else.",
  hint: "Optional",
  help: "Please enter a valid email address.",
  size: "xl",
};
const demo8 = {
  orientation: "horizontal",
  label: "Email",
  help: "Please enter a valid email address.",
  class: "w-72",
};
</script>
<template>
  <DocsPage slug="form-field">
    <DocsSection title="Label">
      <DocsDemo
        theme="formField"
        :props="demo1"
        :controls="[{ key: 'label', label: 'label' }]"
        v-slot="{ props }"
      >
        <UFormField v-bind="props"><UInput placeholder="Enter your email"></UInput></UFormField>
      </DocsDemo>
      <DocsDemo
        theme="formField"
        :props="demo2"
        :controls="[{ key: 'required', label: 'required' }]"
        v-slot="{ props }"
      >
        <UFormField v-bind="props"><UInput placeholder="Enter your email"></UInput></UFormField>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Description">
      <DocsDemo
        theme="formField"
        :props="demo3"
        :controls="[{ key: 'description', label: 'description' }]"
        v-slot="{ props }"
      >
        <UFormField v-bind="props"
          ><UInput placeholder="Enter your email" class="w-full"></UInput
        ></UFormField>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Hint">
      <DocsDemo
        theme="formField"
        :props="demo4"
        :controls="[{ key: 'hint', label: 'hint' }]"
        v-slot="{ props }"
      >
        <UFormField v-bind="props"><UInput placeholder="Enter your email"></UInput></UFormField>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Help">
      <DocsDemo
        theme="formField"
        :props="demo5"
        :controls="[{ key: 'help', label: 'help' }]"
        v-slot="{ props }"
      >
        <UFormField v-bind="props"
          ><UInput placeholder="Enter your email" class="w-full"></UInput
        ></UFormField>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Error">
      <DocsDemo
        theme="formField"
        :props="demo6"
        :controls="[{ key: 'error', label: 'error' }]"
        v-slot="{ props }"
      >
        <UFormField v-bind="props"
          ><UInput placeholder="Enter your email" class="w-full"></UInput
        ></UFormField>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Size">
      <DocsDemo
        theme="formField"
        :props="demo7"
        :controls="[{ key: 'size', label: 'size' }]"
        v-slot="{ props }"
      >
        <UFormField v-bind="props"
          ><UInput placeholder="Enter your email" class="w-full"></UInput
        ></UFormField>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Orientation">
      <DocsDemo
        theme="formField"
        :props="demo8"
        :controls="[
          { key: 'orientation', label: 'orientation' },
          { key: 'help', label: 'help' },
        ]"
        v-slot="{ props }"
      >
        <UFormField v-bind="props"
          ><UInput placeholder="Enter your email" class="w-full"></UInput
        ></UFormField>
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
