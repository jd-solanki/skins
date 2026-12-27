<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import ButtonLoadingAutoExample from "~/docs/examples/button/ButtonLoadingAutoExample.vue";
import ButtonLoadingAutoFormExample from "~/docs/examples/button/ButtonLoadingAutoFormExample.vue";
const demo1 = { label: "Button" };
const demo2 = { color: "neutral" };
const demo3 = { color: "neutral", variant: "outline" };
const demo4 = { size: "xl" };
const demo5 = { icon: "i-lucide-rocket", size: "md", color: "primary", variant: "solid" };
const demo6 = { trailingIcon: "i-lucide-arrow-right", size: "md" };
const demo7 = { icon: "i-lucide-search", size: "md", color: "primary", variant: "solid" };
const demo8 = {
  avatar: { src: "https://github.com/nuxt.png", loading: "lazy" },
  size: "md",
  color: "neutral",
  variant: "outline",
};
const demo9 = {
  avatar: { src: "https://github.com/nuxt.png", loading: "lazy" },
  size: "md",
  color: "neutral",
  variant: "outline",
};
const demo10 = { to: "https://github.com/nuxt/ui", target: "_blank" };
const demo11 = {
  active: true,
  color: "neutral",
  variant: "outline",
  activeColor: "primary",
  activeVariant: "solid",
};
const demo12 = { active: true, activeClass: "font-bold", inactiveClass: "font-light" };
const demo13 = { loading: true, trailing: false };
const demo14 = { loading: true, loadingIcon: "i-lucide-loader" };
const demo15 = { disabled: true };
const demo16 = { class: "font-bold rounded-full" };
const demo17 = {
  icon: "i-lucide-rocket",
  color: "neutral",
  variant: "outline",
  ui: { leadingIcon: "text-primary" },
};
</script>
<template>
  <DocsPage slug="button">
    <DocsSection title="Usage">
      <DocsDemo theme="button" v-slot="{ props }">
        <UButton v-bind="props"><template #default> Button </template></UButton>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Label">
      <DocsDemo
        theme="button"
        :props="demo1"
        :controls="[{ key: 'label', label: 'label' }]"
        v-slot="{ props }"
      >
        <UButton v-bind="props"></UButton>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Color">
      <DocsDemo
        theme="button"
        :props="demo2"
        :controls="[{ key: 'color', label: 'color' }]"
        v-slot="{ props }"
      >
        <UButton v-bind="props"><template #default> Button </template></UButton>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Variant">
      <DocsDemo
        theme="button"
        :props="demo3"
        :controls="[
          { key: 'color', label: 'color' },
          { key: 'variant', label: 'variant' },
        ]"
        v-slot="{ props }"
      >
        <UButton v-bind="props"><template #default> Button </template></UButton>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Size">
      <DocsDemo
        theme="button"
        :props="demo4"
        :controls="[{ key: 'size', label: 'size' }]"
        v-slot="{ props }"
      >
        <UButton v-bind="props"><template #default> Button </template></UButton>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Icon">
      <DocsDemo
        theme="button"
        :props="demo5"
        :controls="[
          { key: 'icon', label: 'icon' },
          { key: 'size', label: 'size' },
          { key: 'color', label: 'color' },
          { key: 'variant', label: 'variant' },
        ]"
        v-slot="{ props }"
      >
        <UButton v-bind="props"><template #default> Button </template></UButton>
      </DocsDemo>
      <DocsDemo
        theme="button"
        :props="demo6"
        :controls="[
          { key: 'trailingIcon', label: 'trailingIcon' },
          { key: 'size', label: 'size' },
        ]"
        v-slot="{ props }"
      >
        <UButton v-bind="props"><template #default> Button </template></UButton>
      </DocsDemo>
      <DocsDemo
        theme="button"
        :props="demo7"
        :controls="[
          { key: 'icon', label: 'icon' },
          { key: 'size', label: 'size' },
          { key: 'color', label: 'color' },
          { key: 'variant', label: 'variant' },
        ]"
        v-slot="{ props }"
      >
        <UButton v-bind="props"></UButton>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Avatar">
      <DocsDemo
        theme="button"
        :props="demo8"
        :controls="[
          { key: 'avatar.src', label: 'avatar.src' },
          { key: 'size', label: 'size' },
          { key: 'color', label: 'color' },
          { key: 'variant', label: 'variant' },
        ]"
        v-slot="{ props }"
      >
        <UButton v-bind="props"><template #default> Button </template></UButton>
      </DocsDemo>
      <DocsDemo
        theme="button"
        :props="demo9"
        :controls="[
          { key: 'avatar.src', label: 'avatar.src' },
          { key: 'size', label: 'size' },
          { key: 'color', label: 'color' },
          { key: 'variant', label: 'variant' },
        ]"
        v-slot="{ props }"
      >
        <UButton v-bind="props"></UButton>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Link">
      <DocsDemo
        theme="button"
        :props="demo10"
        :controls="[{ key: 'to', label: 'to' }]"
        v-slot="{ props }"
      >
        <UButton v-bind="props"><template #default> Button </template></UButton>
      </DocsDemo>
      <DocsDemo
        theme="button"
        :props="demo11"
        :controls="[
          { key: 'active', label: 'active' },
          {
            key: 'activeColor',
            label: 'activeColor',
            items: ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral'],
          },
          {
            key: 'activeVariant',
            label: 'activeVariant',
            items: ['solid', 'outline', 'soft', 'subtle', 'ghost', 'link'],
          },
        ]"
        v-slot="{ props }"
      >
        <UButton v-bind="props">Button</UButton>
      </DocsDemo>
      <DocsDemo
        theme="button"
        :props="demo12"
        :controls="[
          { key: 'active', label: 'active' },
          { key: 'activeClass', label: 'activeClass' },
          { key: 'inactiveClass', label: 'inactiveClass' },
        ]"
        v-slot="{ props }"
      >
        <UButton v-bind="props">Button</UButton>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Loading">
      <DocsDemo
        theme="button"
        :props="demo13"
        :controls="[
          { key: 'loading', label: 'loading' },
          { key: 'trailing', label: 'trailing' },
        ]"
        v-slot="{ props }"
      >
        <UButton v-bind="props">Button</UButton>
      </DocsDemo>
      <DocsDemo v-slot="{ props }">
        <ButtonLoadingAutoExample v-bind="props" />
      </DocsDemo>
      <DocsDemo v-slot="{ props }">
        <ButtonLoadingAutoFormExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Loading Icon">
      <DocsDemo
        theme="button"
        :props="demo14"
        :controls="[
          { key: 'loading', label: 'loading' },
          { key: 'loadingIcon', label: 'loadingIcon' },
        ]"
        v-slot="{ props }"
      >
        <UButton v-bind="props">Button</UButton>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Disabled">
      <DocsDemo
        theme="button"
        :props="demo15"
        :controls="[{ key: 'disabled', label: 'disabled' }]"
        v-slot="{ props }"
      >
        <UButton v-bind="props">Button</UButton>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="class prop">
      <DocsDemo
        theme="button"
        :props="demo16"
        :controls="[{ key: 'class', label: 'class' }]"
        v-slot="{ props }"
      >
        <UButton v-bind="props"><template #default> Button </template></UButton>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="ui prop">
      <DocsDemo theme="button" :props="demo17" v-slot="{ props }">
        <UButton v-bind="props"><template #default> Button </template></UButton>
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
