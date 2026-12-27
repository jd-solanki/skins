<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import ListboxFilterFieldsExample from "~/docs/examples/listbox/ListboxFilterFieldsExample.vue";
import ListboxIgnoreFilterExample from "~/docs/examples/listbox/ListboxIgnoreFilterExample.vue";
import ListboxModelValueExample from "~/docs/examples/listbox/ListboxModelValueExample.vue";
import ListboxSearchTermExample from "~/docs/examples/listbox/ListboxSearchTermExample.vue";
import ListboxTransferListExample from "~/docs/examples/listbox/ListboxTransferListExample.vue";
import ListboxVirtualizeExample from "~/docs/examples/listbox/ListboxVirtualizeExample.vue";
const demo1 = {
  modelValue: { label: "France", icon: "i-lucide-map-pin", value: "FR" },
  items: [
    { label: "France", icon: "i-lucide-map-pin", value: "FR" },
    { label: "Germany", icon: "i-lucide-map-pin", value: "DE" },
    { label: "Italy", icon: "i-lucide-map-pin", value: "IT" },
    { label: "Spain", icon: "i-lucide-map-pin", value: "ES" },
    { label: "Netherlands", icon: "i-lucide-map-pin", value: "NL" },
    { label: "Poland", icon: "i-lucide-map-pin", value: "PL" },
    { label: "Belgium", icon: "i-lucide-map-pin", value: "BE" },
    { label: "Portugal", icon: "i-lucide-map-pin", value: "PT" },
    { label: "Austria", icon: "i-lucide-map-pin", value: "AT" },
    { label: "Sweden", icon: "i-lucide-map-pin", value: "SE" },
  ],
  class: "w-full",
};
const demo2 = {
  items: [
    { label: "France", description: "The Hexagon", icon: "i-lucide-map-pin", value: "FR" },
    {
      label: "Germany",
      description: "The Federal Republic",
      icon: "i-lucide-map-pin",
      value: "DE",
    },
    { label: "Italy", description: "The Boot", icon: "i-lucide-map-pin", value: "IT" },
    { label: "Spain", description: "The Bull Skin", icon: "i-lucide-map-pin", value: "ES" },
  ],
  class: "w-full",
};
const demo3 = {
  items: [
    [
      { label: "France", icon: "i-lucide-map-pin", value: "FR" },
      { label: "Germany", icon: "i-lucide-map-pin", value: "DE" },
      { label: "Italy", icon: "i-lucide-map-pin", value: "IT" },
    ],
    [
      { label: "Brazil", icon: "i-lucide-map-pin", value: "BR" },
      { label: "Argentina", icon: "i-lucide-map-pin", value: "AR" },
    ],
  ],
  class: "w-full",
};
const demo4 = {
  multiple: true,
  items: [
    { label: "France", icon: "i-lucide-map-pin", value: "FR" },
    { label: "Germany", icon: "i-lucide-map-pin", value: "DE" },
    { label: "Italy", icon: "i-lucide-map-pin", value: "IT" },
    { label: "Spain", icon: "i-lucide-map-pin", value: "ES" },
  ],
  class: "w-full",
};
const demo5 = {
  modelValue: "FR",
  valueKey: "value",
  items: [
    { label: "France", icon: "i-lucide-map-pin", value: "FR" },
    { label: "Germany", icon: "i-lucide-map-pin", value: "DE" },
    { label: "Italy", icon: "i-lucide-map-pin", value: "IT" },
    { label: "Spain", icon: "i-lucide-map-pin", value: "ES" },
  ],
  class: "w-full",
};
const demo6 = {
  filter: { placeholder: "Filter...", icon: "i-lucide-search" },
  items: [
    { label: "France", icon: "i-lucide-map-pin", value: "FR" },
    { label: "Germany", icon: "i-lucide-map-pin", value: "DE" },
    { label: "Italy", icon: "i-lucide-map-pin", value: "IT" },
    { label: "Spain", icon: "i-lucide-map-pin", value: "ES" },
    { label: "Netherlands", icon: "i-lucide-map-pin", value: "NL" },
    { label: "Poland", icon: "i-lucide-map-pin", value: "PL" },
  ],
  class: "w-full",
};
const demo7 = {
  modelValue: "FR",
  selectedIcon: "i-lucide-flame",
  valueKey: "value",
  items: [
    { label: "France", icon: "i-lucide-map-pin", value: "FR" },
    { label: "Germany", icon: "i-lucide-map-pin", value: "DE" },
    { label: "Italy", icon: "i-lucide-map-pin", value: "IT" },
    { label: "Spain", icon: "i-lucide-map-pin", value: "ES" },
  ],
  class: "w-full",
};
const demo8 = {
  size: "xl",
  items: [
    { label: "France", icon: "i-lucide-map-pin", value: "FR" },
    { label: "Germany", icon: "i-lucide-map-pin", value: "DE" },
    { label: "Italy", icon: "i-lucide-map-pin", value: "IT" },
    { label: "Spain", icon: "i-lucide-map-pin", value: "ES" },
  ],
  class: "w-full",
};
const demo9 = {
  loading: true,
  items: [
    { label: "France", icon: "i-lucide-map-pin", value: "FR" },
    { label: "Germany", icon: "i-lucide-map-pin", value: "DE" },
  ],
  class: "w-full",
};
const demo10 = {
  disabled: true,
  items: [
    { label: "France", icon: "i-lucide-map-pin", value: "FR" },
    { label: "Germany", icon: "i-lucide-map-pin", value: "DE" },
    { label: "Italy", icon: "i-lucide-map-pin", value: "IT" },
    { label: "Spain", icon: "i-lucide-map-pin", value: "ES" },
  ],
  class: "w-full",
};
const demo11 = {
  items: [
    [
      { type: "label", label: "Fruits" },
      { label: "Apple" },
      { label: "Banana" },
      { label: "Blueberry" },
      { label: "Grapes" },
      { label: "Pineapple" },
    ],
    [
      { type: "label", label: "Vegetables" },
      { label: "Aubergine" },
      { label: "Broccoli" },
      { label: "Carrot" },
      { label: "Courgette" },
      { label: "Leek" },
    ],
  ],
  class: "w-full",
};
const demo12 = {
  items: [
    { label: "Backlog", icon: "i-lucide-circle-help", value: "backlog" },
    { label: "Todo", icon: "i-lucide-circle-plus", value: "todo" },
    { label: "In Progress", icon: "i-lucide-circle-arrow-up", value: "in_progress" },
    { label: "Done", icon: "i-lucide-circle-check", value: "done" },
  ],
  class: "w-full",
};
const demo13 = {
  items: [
    { label: "benjamincanac", avatar: { src: "https://github.com/benjamincanac.png" } },
    { label: "HugoRCD", avatar: { src: "https://github.com/HugoRCD.png" } },
    { label: "atinux", avatar: { src: "https://github.com/atinux.png" } },
    { label: "romhml", avatar: { src: "https://github.com/romhml.png" } },
  ],
  class: "w-full",
};
const demo14 = {
  items: [
    { label: "bug", chip: { color: "error" } },
    { label: "feature", chip: { color: "success" } },
    { label: "enhancement", chip: { color: "info" } },
  ],
  class: "w-full",
};
const demo15 = {
  items: [
    { label: "France", description: "The Hexagon", icon: "i-lucide-map-pin", value: "FR" },
    {
      label: "Germany",
      description: "The Federal Republic",
      icon: "i-lucide-map-pin",
      value: "DE",
    },
    { label: "Italy", description: "The Boot", icon: "i-lucide-map-pin", value: "IT" },
    { label: "Spain", description: "The Bull Skin", icon: "i-lucide-map-pin", value: "ES" },
  ],
  class: "w-full",
};
</script>
<template>
  <DocsPage slug="listbox">
    <DocsSection title="Usage">
      <DocsDemo theme="listbox" :props="demo1" v-slot="{ props }">
        <UListbox v-bind="props"></UListbox>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Items">
      <DocsDemo theme="listbox" :props="demo2" v-slot="{ props }">
        <UListbox v-bind="props"></UListbox>
      </DocsDemo>
      <DocsDemo theme="listbox" :props="demo3" v-slot="{ props }">
        <UListbox v-bind="props"></UListbox>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Multiple">
      <DocsDemo theme="listbox" :props="demo4" v-slot="{ props }">
        <UListbox v-bind="props"></UListbox>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Value Key">
      <DocsDemo theme="listbox" :props="demo5" v-slot="{ props }">
        <UListbox v-bind="props"></UListbox>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Filter">
      <DocsDemo
        theme="listbox"
        :props="demo6"
        :controls="[
          { key: 'filter.placeholder', label: 'filter.placeholder' },
          { key: 'filter.icon', label: 'filter.icon' },
        ]"
        v-slot="{ props }"
      >
        <UListbox v-bind="props"></UListbox>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Selected Icon">
      <DocsDemo
        theme="listbox"
        :props="demo7"
        :controls="[{ key: 'selectedIcon', label: 'selectedIcon' }]"
        v-slot="{ props }"
      >
        <UListbox v-bind="props"></UListbox>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Size">
      <DocsDemo
        theme="listbox"
        :props="demo8"
        :controls="[{ key: 'size', label: 'size' }]"
        v-slot="{ props }"
      >
        <UListbox v-bind="props"></UListbox>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Loading">
      <DocsDemo
        theme="listbox"
        :props="demo9"
        :controls="[{ key: 'loading', label: 'loading' }]"
        v-slot="{ props }"
      >
        <UListbox v-bind="props"></UListbox>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Disabled">
      <DocsDemo
        theme="listbox"
        :props="demo10"
        :controls="[{ key: 'disabled', label: 'disabled' }]"
        v-slot="{ props }"
      >
        <UListbox v-bind="props"></UListbox>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With items type">
      <DocsDemo theme="listbox" :props="demo11" v-slot="{ props }">
        <UListbox v-bind="props"></UListbox>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With icon in items">
      <DocsDemo theme="listbox" :props="demo12" v-slot="{ props }">
        <UListbox v-bind="props"></UListbox>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With avatar in items">
      <DocsDemo theme="listbox" :props="demo13" v-slot="{ props }">
        <UListbox v-bind="props"></UListbox>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With chip in items">
      <DocsDemo theme="listbox" :props="demo14" v-slot="{ props }">
        <UListbox v-bind="props"></UListbox>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With description in items">
      <DocsDemo theme="listbox" :props="demo15" v-slot="{ props }">
        <UListbox v-bind="props"></UListbox>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Control selected item(s)">
      <DocsDemo v-slot="{ props }">
        <ListboxModelValueExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Control search term">
      <DocsDemo v-slot="{ props }">
        <ListboxSearchTermExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With ignore filter">
      <DocsDemo v-slot="{ props }">
        <ListboxIgnoreFilterExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With filter fields">
      <DocsDemo v-slot="{ props }">
        <ListboxFilterFieldsExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With virtualization">
      <DocsDemo v-slot="{ props }">
        <ListboxVirtualizeExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="As a transfer list">
      <DocsDemo v-slot="{ props }">
        <ListboxTransferListExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
