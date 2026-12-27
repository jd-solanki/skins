<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import SelectContentWidthExample from "~/docs/examples/select/SelectContentWidthExample.vue";
import SelectFetchExample from "~/docs/examples/select/SelectFetchExample.vue";
import SelectIconExample from "~/docs/examples/select/SelectIconExample.vue";
import SelectInfiniteScrollExample from "~/docs/examples/select/SelectInfiniteScrollExample.vue";
import SelectItemsAvatarExample from "~/docs/examples/select/SelectItemsAvatarExample.vue";
import SelectItemsChipExample from "~/docs/examples/select/SelectItemsChipExample.vue";
import SelectItemsIconExample from "~/docs/examples/select/SelectItemsIconExample.vue";
import SelectOpenExample from "~/docs/examples/select/SelectOpenExample.vue";
const demo1 = {
  modelValue: "Backlog",
  items: ["Backlog", "Todo", "In Progress", "Done"],
  class: "w-48",
};
const demo2 = {
  modelValue: "Backlog",
  items: ["Backlog", "Todo", "In Progress", "Done"],
  class: "w-48",
};
const demo3 = {
  modelValue: "backlog",
  items: [
    { label: "Backlog", value: "backlog" },
    { label: "Todo", value: "todo" },
    { label: "In Progress", value: "in_progress" },
    { label: "Done", value: "done" },
  ],
  class: "w-48",
};
const demo4 = {
  modelValue: "Apple",
  items: [
    ["Apple", "Banana", "Blueberry", "Grapes", "Pineapple"],
    ["Aubergine", "Broccoli", "Carrot", "Courgette", "Leek"],
  ],
  class: "w-48",
};
const demo5 = {
  modelValue: "backlog",
  valueKey: "id",
  items: [
    { label: "Backlog", id: "backlog" },
    { label: "Todo", id: "todo" },
    { label: "In Progress", id: "in_progress" },
    { label: "Done", id: "done" },
  ],
  class: "w-48",
};
const demo6 = {
  modelValue: ["Backlog", "Todo"],
  multiple: true,
  items: ["Backlog", "Todo", "In Progress", "Done"],
  class: "w-48",
};
const demo7 = {
  placeholder: "Select status",
  items: ["Backlog", "Todo", "In Progress", "Done"],
  class: "w-48",
};
const demo8 = {
  modelValue: "Backlog",
  content: { align: "center", side: "bottom", sideOffset: 8 },
  items: ["Backlog", "Todo", "In Progress", "Done"],
  class: "w-48",
};
const demo9 = {
  modelValue: "Todo",
  content: { position: "item-aligned" },
  items: ["Backlog", "Todo", "In Progress", "Done"],
  class: "w-48",
};
const demo10 = {
  modelValue: "Backlog",
  arrow: true,
  items: ["Backlog", "Todo", "In Progress", "Done"],
  class: "w-48",
};
const demo11 = {
  modelValue: "Backlog",
  color: "neutral",
  highlight: true,
  items: ["Backlog", "Todo", "In Progress", "Done"],
  class: "w-48",
};
const demo12 = {
  modelValue: "Backlog",
  color: "neutral",
  variant: "subtle",
  highlight: false,
  items: ["Backlog", "Todo", "In Progress", "Done"],
  class: "w-48",
};
const demo13 = {
  modelValue: "Backlog",
  size: "xl",
  items: ["Backlog", "Todo", "In Progress", "Done"],
  class: "w-48",
};
const demo14 = {
  modelValue: "Backlog",
  icon: "i-lucide-search",
  size: "md",
  items: ["Backlog", "Todo", "In Progress", "Done"],
  class: "w-48",
};
const demo15 = {
  modelValue: "Backlog",
  trailingIcon: "i-lucide-arrow-down",
  size: "md",
  items: ["Backlog", "Todo", "In Progress", "Done"],
  class: "w-48",
};
const demo16 = {
  modelValue: "Backlog",
  selectedIcon: "i-lucide-flame",
  size: "md",
  items: ["Backlog", "Todo", "In Progress", "Done"],
  class: "w-48",
};
const demo17 = {
  modelValue: "Nuxt",
  avatar: { src: "https://github.com/nuxt.png", loading: "lazy" },
  items: ["Nuxt", "NuxtHub", "NuxtLabs", "Nuxt Modules", "Nuxt Community"],
  class: "w-48",
};
const demo18 = {
  modelValue: "Backlog",
  loading: true,
  trailing: false,
  items: ["Backlog", "Todo", "In Progress", "Done"],
  class: "w-48",
};
const demo19 = {
  modelValue: "Backlog",
  loading: true,
  loadingIcon: "i-lucide-loader",
  items: ["Backlog", "Todo", "In Progress", "Done"],
  class: "w-48",
};
const demo20 = {
  disabled: true,
  placeholder: "Select status",
  items: ["Backlog", "Todo", "In Progress", "Done"],
  class: "w-48",
};
const demo21 = {
  modelValue: "Apple",
  items: [
    { type: "label", label: "Fruits" },
    "Apple",
    "Banana",
    "Blueberry",
    "Grapes",
    "Pineapple",
    { type: "separator" },
    { type: "label", label: "Vegetables" },
    "Aubergine",
    "Broccoli",
    "Carrot",
    "Courgette",
    "Leek",
  ],
  class: "w-48",
};
</script>
<template>
  <DocsPage slug="select">
    <DocsSection title="Usage">
      <DocsDemo theme="select" :props="demo1" v-slot="{ props }">
        <USelect v-bind="props"></USelect>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Items">
      <DocsDemo theme="select" :props="demo2" v-slot="{ props }">
        <USelect v-bind="props"></USelect>
      </DocsDemo>
      <DocsDemo theme="select" :props="demo3" v-slot="{ props }">
        <USelect v-bind="props"></USelect>
      </DocsDemo>
      <DocsDemo theme="select" :props="demo4" v-slot="{ props }">
        <USelect v-bind="props"></USelect>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Value Key">
      <DocsDemo theme="select" :props="demo5" v-slot="{ props }">
        <USelect v-bind="props"></USelect>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Multiple">
      <DocsDemo theme="select" :props="demo6" v-slot="{ props }">
        <USelect v-bind="props"></USelect>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Placeholder">
      <DocsDemo
        theme="select"
        :props="demo7"
        :controls="[{ key: 'placeholder', label: 'placeholder' }]"
        v-slot="{ props }"
      >
        <USelect v-bind="props"></USelect>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Content">
      <DocsDemo
        theme="select"
        :props="demo8"
        :controls="[
          { key: 'content.align', label: 'content.align', items: ['start', 'center', 'end'] },
          { key: 'content.side', label: 'content.side', items: ['right', 'left', 'top', 'bottom'] },
          { key: 'content.sideOffset', label: 'content.sideOffset' },
        ]"
        v-slot="{ props }"
      >
        <USelect v-bind="props"></USelect>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Position">
      <DocsDemo
        theme="select"
        :props="demo9"
        :controls="[
          { key: 'content.position', label: 'content.position', items: ['item-aligned', 'popper'] },
        ]"
        v-slot="{ props }"
      >
        <USelect v-bind="props"></USelect>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Arrow">
      <DocsDemo theme="select" :props="demo10" v-slot="{ props }">
        <USelect v-bind="props"></USelect>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Color">
      <DocsDemo
        theme="select"
        :props="demo11"
        :controls="[
          { key: 'color', label: 'color' },
          { key: 'highlight', label: 'highlight' },
        ]"
        v-slot="{ props }"
      >
        <USelect v-bind="props"></USelect>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Variant">
      <DocsDemo
        theme="select"
        :props="demo12"
        :controls="[
          { key: 'color', label: 'color' },
          { key: 'variant', label: 'variant' },
          { key: 'highlight', label: 'highlight' },
        ]"
        v-slot="{ props }"
      >
        <USelect v-bind="props"></USelect>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Size">
      <DocsDemo
        theme="select"
        :props="demo13"
        :controls="[{ key: 'size', label: 'size' }]"
        v-slot="{ props }"
      >
        <USelect v-bind="props"></USelect>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Icon">
      <DocsDemo
        theme="select"
        :props="demo14"
        :controls="[
          { key: 'icon', label: 'icon' },
          { key: 'size', label: 'size' },
        ]"
        v-slot="{ props }"
      >
        <USelect v-bind="props"></USelect>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Trailing Icon">
      <DocsDemo
        theme="select"
        :props="demo15"
        :controls="[
          { key: 'trailingIcon', label: 'trailingIcon' },
          { key: 'size', label: 'size' },
        ]"
        v-slot="{ props }"
      >
        <USelect v-bind="props"></USelect>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Selected Icon">
      <DocsDemo
        theme="select"
        :props="demo16"
        :controls="[
          { key: 'selectedIcon', label: 'selectedIcon' },
          { key: 'size', label: 'size' },
        ]"
        v-slot="{ props }"
      >
        <USelect v-bind="props"></USelect>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Avatar">
      <DocsDemo
        theme="select"
        :props="demo17"
        :controls="[{ key: 'avatar.src', label: 'avatar.src' }]"
        v-slot="{ props }"
      >
        <USelect v-bind="props"></USelect>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Loading">
      <DocsDemo
        theme="select"
        :props="demo18"
        :controls="[
          { key: 'loading', label: 'loading' },
          { key: 'trailing', label: 'trailing' },
        ]"
        v-slot="{ props }"
      >
        <USelect v-bind="props"></USelect>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Loading Icon">
      <DocsDemo
        theme="select"
        :props="demo19"
        :controls="[
          { key: 'loading', label: 'loading' },
          { key: 'loadingIcon', label: 'loadingIcon' },
        ]"
        v-slot="{ props }"
      >
        <USelect v-bind="props"></USelect>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Disabled">
      <DocsDemo
        theme="select"
        :props="demo20"
        :controls="[{ key: 'disabled', label: 'disabled' }]"
        v-slot="{ props }"
      >
        <USelect v-bind="props"></USelect>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With items type">
      <DocsDemo theme="select" :props="demo21" v-slot="{ props }">
        <USelect v-bind="props"></USelect>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With icon in items">
      <DocsDemo v-slot="{ props }">
        <SelectItemsIconExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With avatar in items">
      <DocsDemo v-slot="{ props }">
        <SelectItemsAvatarExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With chip in items">
      <DocsDemo v-slot="{ props }">
        <SelectItemsChipExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Control open state">
      <DocsDemo v-slot="{ props }">
        <SelectOpenExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With rotating icon">
      <DocsDemo v-slot="{ props }">
        <SelectIconExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With fetched items">
      <DocsDemo v-slot="{ props }">
        <SelectFetchExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With infinite scroll">
      <DocsDemo overflow-hidden v-slot="{ props }">
        <SelectInfiniteScrollExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With full content width">
      <DocsDemo v-slot="{ props }">
        <SelectContentWidthExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
