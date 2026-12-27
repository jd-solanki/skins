<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import SelectMenuContentWidthExample from "~/docs/examples/select-menu/SelectMenuContentWidthExample.vue";
import SelectMenuCountriesExample from "~/docs/examples/select-menu/SelectMenuCountriesExample.vue";
import SelectMenuCreateItemExample from "~/docs/examples/select-menu/SelectMenuCreateItemExample.vue";
import SelectMenuFetchExample from "~/docs/examples/select-menu/SelectMenuFetchExample.vue";
import SelectMenuFilterFieldsExample from "~/docs/examples/select-menu/SelectMenuFilterFieldsExample.vue";
import SelectMenuIconExample from "~/docs/examples/select-menu/SelectMenuIconExample.vue";
import SelectMenuIgnoreFilterExample from "~/docs/examples/select-menu/SelectMenuIgnoreFilterExample.vue";
import SelectMenuInfiniteScrollExample from "~/docs/examples/select-menu/SelectMenuInfiniteScrollExample.vue";
import SelectMenuItemsAvatarExample from "~/docs/examples/select-menu/SelectMenuItemsAvatarExample.vue";
import SelectMenuItemsChipExample from "~/docs/examples/select-menu/SelectMenuItemsChipExample.vue";
import SelectMenuItemsIconExample from "~/docs/examples/select-menu/SelectMenuItemsIconExample.vue";
import SelectMenuOpenExample from "~/docs/examples/select-menu/SelectMenuOpenExample.vue";
import SelectMenuSearchTermExample from "~/docs/examples/select-menu/SelectMenuSearchTermExample.vue";
import SelectMenuVirtualizeExample from "~/docs/examples/select-menu/SelectMenuVirtualizeExample.vue";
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
  modelValue: { label: "Todo" },
  items: [{ label: "Backlog" }, { label: "Todo" }, { label: "In Progress" }, { label: "Done" }],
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
  modelValue: "todo",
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
  modelValue: { label: "Backlog", icon: "i-lucide-circle-help" },
  searchInput: { placeholder: "Filter...", icon: "i-lucide-search" },
  items: [
    { label: "Backlog", icon: "i-lucide-circle-help" },
    { label: "Todo", icon: "i-lucide-circle-plus" },
    { label: "In Progress", icon: "i-lucide-circle-arrow-up" },
    { label: "Done", icon: "i-lucide-circle-check" },
  ],
  class: "w-48",
};
const demo9 = {
  modelValue: "Backlog",
  content: { align: "center", side: "bottom", sideOffset: 8 },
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
  modelValue: "Backlog",
  clear: true,
  items: ["Backlog", "Todo", "In Progress", "Done"],
  class: "w-48",
};
const demo18 = {
  modelValue: "Backlog",
  clear: true,
  clearIcon: "i-lucide-trash",
  items: ["Backlog", "Todo", "In Progress", "Done"],
  class: "w-48",
};
const demo19 = {
  modelValue: "Nuxt",
  avatar: { src: "https://github.com/nuxt.png", loading: "lazy" },
  items: ["Nuxt", "NuxtHub", "NuxtLabs", "Nuxt Modules", "Nuxt Community"],
  class: "w-48",
};
const demo20 = {
  modelValue: "Backlog",
  loading: true,
  trailing: false,
  items: ["Backlog", "Todo", "In Progress", "Done"],
  class: "w-48",
};
const demo21 = {
  modelValue: "Backlog",
  loading: true,
  loadingIcon: "i-lucide-loader",
  items: ["Backlog", "Todo", "In Progress", "Done"],
  class: "w-48",
};
const demo22 = {
  disabled: true,
  placeholder: "Select status",
  items: ["Backlog", "Todo", "In Progress", "Done"],
  class: "w-48",
};
const demo23 = {
  modelValue: "Apple",
  items: [
    [{ type: "label", label: "Fruits" }, "Apple", "Banana", "Blueberry", "Grapes", "Pineapple"],
    [
      { type: "label", label: "Vegetables" },
      "Aubergine",
      "Broccoli",
      "Carrot",
      "Courgette",
      "Leek",
    ],
  ],
  class: "w-48",
};
</script>
<template>
  <DocsPage slug="select-menu">
    <DocsSection title="Usage">
      <DocsDemo theme="selectMenu" :props="demo1" v-slot="{ props }">
        <USelectMenu v-bind="props"></USelectMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Items">
      <DocsDemo theme="selectMenu" :props="demo2" v-slot="{ props }">
        <USelectMenu v-bind="props"></USelectMenu>
      </DocsDemo>
      <DocsDemo theme="selectMenu" :props="demo3" v-slot="{ props }">
        <USelectMenu v-bind="props"></USelectMenu>
      </DocsDemo>
      <DocsDemo theme="selectMenu" :props="demo4" v-slot="{ props }">
        <USelectMenu v-bind="props"></USelectMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Value Key">
      <DocsDemo theme="selectMenu" :props="demo5" v-slot="{ props }">
        <USelectMenu v-bind="props"></USelectMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Multiple">
      <DocsDemo theme="selectMenu" :props="demo6" v-slot="{ props }">
        <USelectMenu v-bind="props"></USelectMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Placeholder">
      <DocsDemo
        theme="selectMenu"
        :props="demo7"
        :controls="[{ key: 'placeholder', label: 'placeholder' }]"
        v-slot="{ props }"
      >
        <USelectMenu v-bind="props"></USelectMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Search Input">
      <DocsDemo
        theme="selectMenu"
        :props="demo8"
        :controls="[
          { key: 'searchInput.placeholder', label: 'searchInput.placeholder' },
          { key: 'searchInput.icon', label: 'searchInput.icon' },
        ]"
        v-slot="{ props }"
      >
        <USelectMenu v-bind="props"></USelectMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Content">
      <DocsDemo
        theme="selectMenu"
        :props="demo9"
        :controls="[
          { key: 'content.align', label: 'content.align', items: ['start', 'center', 'end'] },
          { key: 'content.side', label: 'content.side', items: ['right', 'left', 'top', 'bottom'] },
          { key: 'content.sideOffset', label: 'content.sideOffset' },
        ]"
        v-slot="{ props }"
      >
        <USelectMenu v-bind="props"></USelectMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Arrow">
      <DocsDemo theme="selectMenu" :props="demo10" v-slot="{ props }">
        <USelectMenu v-bind="props"></USelectMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Color">
      <DocsDemo
        theme="selectMenu"
        :props="demo11"
        :controls="[
          { key: 'color', label: 'color' },
          { key: 'highlight', label: 'highlight' },
        ]"
        v-slot="{ props }"
      >
        <USelectMenu v-bind="props"></USelectMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Variant">
      <DocsDemo
        theme="selectMenu"
        :props="demo12"
        :controls="[
          { key: 'color', label: 'color' },
          { key: 'variant', label: 'variant' },
          { key: 'highlight', label: 'highlight' },
        ]"
        v-slot="{ props }"
      >
        <USelectMenu v-bind="props"></USelectMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Size">
      <DocsDemo
        theme="selectMenu"
        :props="demo13"
        :controls="[{ key: 'size', label: 'size' }]"
        v-slot="{ props }"
      >
        <USelectMenu v-bind="props"></USelectMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Icon">
      <DocsDemo
        theme="selectMenu"
        :props="demo14"
        :controls="[
          { key: 'icon', label: 'icon' },
          { key: 'size', label: 'size' },
        ]"
        v-slot="{ props }"
      >
        <USelectMenu v-bind="props"></USelectMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Trailing Icon">
      <DocsDemo
        theme="selectMenu"
        :props="demo15"
        :controls="[
          { key: 'trailingIcon', label: 'trailingIcon' },
          { key: 'size', label: 'size' },
        ]"
        v-slot="{ props }"
      >
        <USelectMenu v-bind="props"></USelectMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Selected Icon">
      <DocsDemo
        theme="selectMenu"
        :props="demo16"
        :controls="[
          { key: 'selectedIcon', label: 'selectedIcon' },
          { key: 'size', label: 'size' },
        ]"
        v-slot="{ props }"
      >
        <USelectMenu v-bind="props"></USelectMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Clear">
      <DocsDemo
        theme="selectMenu"
        :props="demo17"
        :controls="[{ key: 'clear', label: 'clear', items: [true, false] }]"
        v-slot="{ props }"
      >
        <USelectMenu v-bind="props"></USelectMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Clear Icon">
      <DocsDemo
        theme="selectMenu"
        :props="demo18"
        :controls="[
          { key: 'clear', label: 'clear', items: [true, false] },
          { key: 'clearIcon', label: 'clearIcon' },
        ]"
        v-slot="{ props }"
      >
        <USelectMenu v-bind="props"></USelectMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Avatar">
      <DocsDemo
        theme="selectMenu"
        :props="demo19"
        :controls="[{ key: 'avatar.src', label: 'avatar.src' }]"
        v-slot="{ props }"
      >
        <USelectMenu v-bind="props"></USelectMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Loading">
      <DocsDemo
        theme="selectMenu"
        :props="demo20"
        :controls="[
          { key: 'loading', label: 'loading' },
          { key: 'trailing', label: 'trailing' },
        ]"
        v-slot="{ props }"
      >
        <USelectMenu v-bind="props"></USelectMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Loading Icon">
      <DocsDemo
        theme="selectMenu"
        :props="demo21"
        :controls="[
          { key: 'loading', label: 'loading' },
          { key: 'loadingIcon', label: 'loadingIcon' },
        ]"
        v-slot="{ props }"
      >
        <USelectMenu v-bind="props"></USelectMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Disabled">
      <DocsDemo
        theme="selectMenu"
        :props="demo22"
        :controls="[{ key: 'disabled', label: 'disabled' }]"
        v-slot="{ props }"
      >
        <USelectMenu v-bind="props"></USelectMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With items type">
      <DocsDemo theme="selectMenu" :props="demo23" v-slot="{ props }">
        <USelectMenu v-bind="props"></USelectMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With icon in items">
      <DocsDemo v-slot="{ props }">
        <SelectMenuItemsIconExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With avatar in items">
      <DocsDemo v-slot="{ props }">
        <SelectMenuItemsAvatarExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With chip in items">
      <DocsDemo v-slot="{ props }">
        <SelectMenuItemsChipExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Control open state">
      <DocsDemo v-slot="{ props }">
        <SelectMenuOpenExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Control search term">
      <DocsDemo v-slot="{ props }">
        <SelectMenuSearchTermExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With rotating icon">
      <DocsDemo v-slot="{ props }">
        <SelectMenuIconExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With create item">
      <DocsDemo v-slot="{ props }">
        <SelectMenuCreateItemExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With fetched items">
      <DocsDemo v-slot="{ props }">
        <SelectMenuFetchExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With ignore filter">
      <DocsDemo v-slot="{ props }">
        <SelectMenuIgnoreFilterExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With filter fields">
      <DocsDemo v-slot="{ props }">
        <SelectMenuFilterFieldsExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With virtualization">
      <DocsDemo v-slot="{ props }">
        <SelectMenuVirtualizeExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With infinite scroll">
      <DocsDemo overflow-hidden v-slot="{ props }">
        <SelectMenuInfiniteScrollExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With full content width">
      <DocsDemo v-slot="{ props }">
        <SelectMenuContentWidthExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="As a country picker">
      <DocsDemo v-slot="{ props }">
        <SelectMenuCountriesExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
