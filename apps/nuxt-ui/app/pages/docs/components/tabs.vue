<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import TabsBottomTabBarExample from "~/docs/examples/tabs/TabsBottomTabBarExample.vue";
import TabsContentSlotExample from "~/docs/examples/tabs/TabsContentSlotExample.vue";
import TabsCustomSlotExample from "~/docs/examples/tabs/TabsCustomSlotExample.vue";
import TabsExample from "~/docs/examples/tabs/TabsExample.vue";
import TabsModelValueExample from "~/docs/examples/tabs/TabsModelValueExample.vue";
import TabsRouteQueryExample from "~/docs/examples/tabs/TabsRouteQueryExample.vue";
const demo1 = { class: "w-full" };
const demo2 = {
  items: [
    { label: "Account", icon: "i-lucide-user", content: "This is the account content." },
    { label: "Password", icon: "i-lucide-lock", content: "This is the password content." },
  ],
  class: "w-full",
};
const demo3 = {
  content: false,
  items: [
    { label: "Account", icon: "i-lucide-user", content: "This is the account content." },
    { label: "Password", icon: "i-lucide-lock", content: "This is the password content." },
  ],
  class: "w-full",
};
const demo4 = {
  unmountOnHide: false,
  items: [
    { label: "Account", icon: "i-lucide-user", content: "This is the account content." },
    { label: "Password", icon: "i-lucide-lock", content: "This is the password content." },
  ],
  class: "w-full",
};
const demo5 = {
  color: "neutral",
  content: false,
  items: [{ label: "Account" }, { label: "Password" }],
  class: "w-full",
};
const demo6 = {
  color: "neutral",
  variant: "link",
  content: false,
  items: [{ label: "Account" }, { label: "Password" }],
  class: "w-full",
};
const demo7 = {
  size: "xl",
  variant: "pill",
  content: false,
  items: [{ label: "Account" }, { label: "Password" }],
  class: "w-full",
};
const demo8 = {
  orientation: "vertical",
  variant: "pill",
  content: false,
  items: [{ label: "Account" }, { label: "Password" }],
  class: "w-full",
};
</script>
<template>
  <DocsPage slug="tabs">
    <DocsSection title="Usage">
      <DocsDemo :props="demo1" v-slot="{ props }">
        <TabsExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Items">
      <DocsDemo theme="tabs" :props="demo2" v-slot="{ props }">
        <UTabs v-bind="props"></UTabs>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Content">
      <DocsDemo theme="tabs" :props="demo3" v-slot="{ props }">
        <UTabs v-bind="props"></UTabs>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Unmount">
      <DocsDemo
        theme="tabs"
        :props="demo4"
        :controls="[{ key: 'unmountOnHide', label: 'unmountOnHide' }]"
        v-slot="{ props }"
      >
        <UTabs v-bind="props"></UTabs>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Color">
      <DocsDemo
        theme="tabs"
        :props="demo5"
        :controls="[{ key: 'color', label: 'color' }]"
        v-slot="{ props }"
      >
        <UTabs v-bind="props"></UTabs>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Variant">
      <DocsDemo
        theme="tabs"
        :props="demo6"
        :controls="[
          { key: 'color', label: 'color' },
          { key: 'variant', label: 'variant' },
        ]"
        v-slot="{ props }"
      >
        <UTabs v-bind="props"></UTabs>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Size">
      <DocsDemo
        theme="tabs"
        :props="demo7"
        :controls="[
          { key: 'size', label: 'size' },
          { key: 'variant', label: 'variant' },
        ]"
        v-slot="{ props }"
      >
        <UTabs v-bind="props"></UTabs>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Orientation">
      <DocsDemo
        theme="tabs"
        :props="demo8"
        :controls="[
          { key: 'orientation', label: 'orientation' },
          { key: 'variant', label: 'variant' },
        ]"
        v-slot="{ props }"
      >
        <UTabs v-bind="props"></UTabs>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Control active item">
      <DocsDemo v-slot="{ props }">
        <TabsModelValueExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With route query">
      <DocsDemo v-slot="{ props }">
        <TabsRouteQueryExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With content slot">
      <DocsDemo v-slot="{ props }">
        <TabsContentSlotExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With bottom tab bar">
      <DocsDemo v-slot="{ props }">
        <TabsBottomTabBarExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With custom slot">
      <DocsDemo v-slot="{ props }">
        <TabsCustomSlotExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
