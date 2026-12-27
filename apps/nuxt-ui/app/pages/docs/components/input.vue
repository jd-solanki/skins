<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import InputCharacterLimitExample from "~/docs/examples/input/InputCharacterLimitExample.vue";
import InputClearButtonExample from "~/docs/examples/input/InputClearButtonExample.vue";
import InputCopyButtonExample from "~/docs/examples/input/InputCopyButtonExample.vue";
import InputFieldGroupExample from "~/docs/examples/input/InputFieldGroupExample.vue";
import InputFloatingLabelExample from "~/docs/examples/input/InputFloatingLabelExample.vue";
import InputFormFieldExample from "~/docs/examples/input/InputFormFieldExample.vue";
import InputKbdExample from "~/docs/examples/input/InputKbdExample.vue";
import InputMaskExample from "~/docs/examples/input/InputMaskExample.vue";
import InputPasswordStrengthIndicatorExample from "~/docs/examples/input/InputPasswordStrengthIndicatorExample.vue";
import InputPasswordToggleExample from "~/docs/examples/input/InputPasswordToggleExample.vue";
import InputPhoneNumberExample from "~/docs/examples/input/InputPhoneNumberExample.vue";
const demo1 = { modelValue: "" };
const demo2 = { type: "file" };
const demo3 = { placeholder: "Search..." };
const demo4 = { color: "neutral", highlight: true, placeholder: "Search..." };
const demo5 = { color: "neutral", variant: "subtle", highlight: false, placeholder: "Search..." };
const demo6 = { size: "xl", placeholder: "Search..." };
const demo7 = { icon: "i-lucide-search", size: "md", variant: "outline", placeholder: "Search..." };
const demo8 = { trailingIcon: "i-lucide-at-sign", placeholder: "Enter your email", size: "md" };
const demo9 = {
  avatar: { src: "https://github.com/nuxt.png", loading: "lazy" },
  size: "md",
  variant: "outline",
  placeholder: "Search...",
};
const demo10 = { loading: true, trailing: false, placeholder: "Search..." };
const demo11 = { loading: true, loadingIcon: "i-lucide-loader", placeholder: "Search..." };
const demo12 = { disabled: true, placeholder: "Search..." };
</script>
<template>
  <DocsPage slug="input">
    <DocsSection title="Usage">
      <DocsDemo theme="input" :props="demo1" v-slot="{ props }">
        <UInput v-bind="props"></UInput>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Type">
      <DocsDemo
        theme="input"
        :props="demo2"
        :controls="[
          { key: 'type', label: 'type', items: ['text', 'number', 'password', 'search', 'file'] },
        ]"
        v-slot="{ props }"
      >
        <UInput v-bind="props"></UInput>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Placeholder">
      <DocsDemo
        theme="input"
        :props="demo3"
        :controls="[{ key: 'placeholder', label: 'placeholder' }]"
        v-slot="{ props }"
      >
        <UInput v-bind="props"></UInput>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Color">
      <DocsDemo
        theme="input"
        :props="demo4"
        :controls="[
          { key: 'color', label: 'color' },
          { key: 'highlight', label: 'highlight' },
        ]"
        v-slot="{ props }"
      >
        <UInput v-bind="props"></UInput>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Variant">
      <DocsDemo
        theme="input"
        :props="demo5"
        :controls="[
          { key: 'color', label: 'color' },
          { key: 'variant', label: 'variant' },
          { key: 'highlight', label: 'highlight' },
        ]"
        v-slot="{ props }"
      >
        <UInput v-bind="props"></UInput>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Size">
      <DocsDemo
        theme="input"
        :props="demo6"
        :controls="[{ key: 'size', label: 'size' }]"
        v-slot="{ props }"
      >
        <UInput v-bind="props"></UInput>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Icon">
      <DocsDemo
        theme="input"
        :props="demo7"
        :controls="[
          { key: 'icon', label: 'icon' },
          { key: 'size', label: 'size' },
          { key: 'variant', label: 'variant' },
        ]"
        v-slot="{ props }"
      >
        <UInput v-bind="props"></UInput>
      </DocsDemo>
      <DocsDemo
        theme="input"
        :props="demo8"
        :controls="[
          { key: 'trailingIcon', label: 'trailingIcon' },
          { key: 'size', label: 'size' },
        ]"
        v-slot="{ props }"
      >
        <UInput v-bind="props"></UInput>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Avatar">
      <DocsDemo
        theme="input"
        :props="demo9"
        :controls="[
          { key: 'avatar.src', label: 'avatar.src' },
          { key: 'size', label: 'size' },
          { key: 'variant', label: 'variant' },
        ]"
        v-slot="{ props }"
      >
        <UInput v-bind="props"></UInput>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Loading">
      <DocsDemo
        theme="input"
        :props="demo10"
        :controls="[
          { key: 'loading', label: 'loading' },
          { key: 'trailing', label: 'trailing' },
        ]"
        v-slot="{ props }"
      >
        <UInput v-bind="props"></UInput>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Loading Icon">
      <DocsDemo
        theme="input"
        :props="demo11"
        :controls="[
          { key: 'loading', label: 'loading' },
          { key: 'loadingIcon', label: 'loadingIcon' },
        ]"
        v-slot="{ props }"
      >
        <UInput v-bind="props"></UInput>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Disabled">
      <DocsDemo
        theme="input"
        :props="demo12"
        :controls="[{ key: 'disabled', label: 'disabled' }]"
        v-slot="{ props }"
      >
        <UInput v-bind="props"></UInput>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With clear button">
      <DocsDemo v-slot="{ props }">
        <InputClearButtonExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With copy button">
      <DocsDemo v-slot="{ props }">
        <InputCopyButtonExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With password toggle">
      <DocsDemo v-slot="{ props }">
        <InputPasswordToggleExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With password strength indicator">
      <DocsDemo v-slot="{ props }">
        <InputPasswordStrengthIndicatorExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With character limit">
      <DocsDemo v-slot="{ props }">
        <InputCharacterLimitExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With keyboard shortcut">
      <DocsDemo v-slot="{ props }">
        <InputKbdExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With mask">
      <DocsDemo v-slot="{ props }">
        <InputMaskExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With floating label">
      <DocsDemo v-slot="{ props }">
        <InputFloatingLabelExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Within a FormField">
      <DocsDemo v-slot="{ props }">
        <InputFormFieldExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Within a FieldGroup">
      <DocsDemo v-slot="{ props }">
        <InputFieldGroupExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="As a phone number input">
      <DocsDemo v-slot="{ props }">
        <InputPhoneNumberExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
