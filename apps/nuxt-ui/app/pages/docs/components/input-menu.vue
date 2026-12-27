<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import InputMenuContentWidthExample from "~/docs/examples/input-menu/InputMenuContentWidthExample.vue";
import InputMenuCountriesExample from "~/docs/examples/input-menu/InputMenuCountriesExample.vue";
import InputMenuCreateItemExample from "~/docs/examples/input-menu/InputMenuCreateItemExample.vue";
import InputMenuFetchExample from "~/docs/examples/input-menu/InputMenuFetchExample.vue";
import InputMenuFilterFieldsExample from "~/docs/examples/input-menu/InputMenuFilterFieldsExample.vue";
import InputMenuFloatingLabelExample from "~/docs/examples/input-menu/InputMenuFloatingLabelExample.vue";
import InputMenuIconExample from "~/docs/examples/input-menu/InputMenuIconExample.vue";
import InputMenuIgnoreFilterExample from "~/docs/examples/input-menu/InputMenuIgnoreFilterExample.vue";
import InputMenuInfiniteScrollExample from "~/docs/examples/input-menu/InputMenuInfiniteScrollExample.vue";
import InputMenuItemsAvatarExample from "~/docs/examples/input-menu/InputMenuItemsAvatarExample.vue";
import InputMenuItemsChipExample from "~/docs/examples/input-menu/InputMenuItemsChipExample.vue";
import InputMenuItemsIconExample from "~/docs/examples/input-menu/InputMenuItemsIconExample.vue";
import InputMenuModeExample from "~/docs/examples/input-menu/InputMenuModeExample.vue";
import InputMenuOpenExample from "~/docs/examples/input-menu/InputMenuOpenExample.vue";
import InputMenuOpenFocusExample from "~/docs/examples/input-menu/InputMenuOpenFocusExample.vue";
import InputMenuSearchTermExample from "~/docs/examples/input-menu/InputMenuSearchTermExample.vue";
import InputMenuVirtualizeExample from "~/docs/examples/input-menu/InputMenuVirtualizeExample.vue";
const demo1 = { modelValue: "Backlog", items: ["Backlog", "Todo", "In Progress", "Done"] };
const demo2 = { modelValue: "Backlog", items: ["Backlog", "Todo", "In Progress", "Done"] };
const demo3 = {
  modelValue: { label: "Todo" },
  items: [{ label: "Backlog" }, { label: "Todo" }, { label: "In Progress" }, { label: "Done" }],
};
const demo4 = {
  modelValue: "Apple",
  items: [
    ["Apple", "Banana", "Blueberry", "Grapes", "Pineapple"],
    ["Aubergine", "Broccoli", "Carrot", "Courgette", "Leek"],
  ],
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
};
const demo6 = {
  modelValue: ["Backlog", "Todo"],
  multiple: true,
  items: ["Backlog", "Todo", "In Progress", "Done"],
};
const demo7 = {
  modelValue: ["Backlog", "Todo"],
  multiple: true,
  deleteIcon: "i-lucide-trash",
  items: ["Backlog", "Todo", "In Progress", "Done"],
};
const demo8 = { placeholder: "Select status", items: ["Backlog", "Todo", "In Progress", "Done"] };
const demo9 = {
  modelValue: "Backlog",
  content: { align: "center", side: "bottom", sideOffset: 8 },
  items: ["Backlog", "Todo", "In Progress", "Done"],
};
const demo10 = {
  modelValue: "Backlog",
  arrow: true,
  items: ["Backlog", "Todo", "In Progress", "Done"],
};
const demo11 = {
  modelValue: "Backlog",
  color: "neutral",
  highlight: true,
  items: ["Backlog", "Todo", "In Progress", "Done"],
};
const demo12 = {
  modelValue: "Backlog",
  color: "neutral",
  variant: "subtle",
  highlight: false,
  items: ["Backlog", "Todo", "In Progress", "Done"],
};
const demo13 = {
  modelValue: "Backlog",
  size: "xl",
  items: ["Backlog", "Todo", "In Progress", "Done"],
};
const demo14 = {
  modelValue: "Backlog",
  icon: "i-lucide-search",
  size: "md",
  items: ["Backlog", "Todo", "In Progress", "Done"],
};
const demo15 = {
  modelValue: "Backlog",
  trailingIcon: "i-lucide-arrow-down",
  size: "md",
  items: ["Backlog", "Todo", "In Progress", "Done"],
};
const demo16 = {
  modelValue: "Backlog",
  selectedIcon: "i-lucide-flame",
  size: "md",
  items: ["Backlog", "Todo", "In Progress", "Done"],
};
const demo17 = {
  modelValue: "Backlog",
  clear: true,
  items: ["Backlog", "Todo", "In Progress", "Done"],
};
const demo18 = {
  modelValue: "Backlog",
  clear: true,
  clearIcon: "i-lucide-trash",
  items: ["Backlog", "Todo", "In Progress", "Done"],
};
const demo19 = {
  modelValue: "Nuxt",
  avatar: { src: "https://github.com/nuxt.png", loading: "lazy" },
  items: ["Nuxt", "NuxtHub", "NuxtLabs", "Nuxt Modules", "Nuxt Community"],
};
const demo20 = {
  modelValue: "Backlog",
  loading: true,
  trailing: false,
  items: ["Backlog", "Todo", "In Progress", "Done"],
};
const demo21 = {
  modelValue: "Backlog",
  loading: true,
  loadingIcon: "i-lucide-loader",
  items: ["Backlog", "Todo", "In Progress", "Done"],
};
const demo22 = {
  disabled: true,
  placeholder: "Select status",
  items: ["Backlog", "Todo", "In Progress", "Done"],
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
};
</script>
<template>
  <DocsPage slug="input-menu">
    <DocsSection title="Usage">
      <DocsDemo theme="inputMenu" :props="demo1" v-slot="{ props }">
        <UInputMenu v-bind="props"></UInputMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Items">
      <DocsDemo theme="inputMenu" :props="demo2" v-slot="{ props }">
        <UInputMenu v-bind="props"></UInputMenu>
      </DocsDemo>
      <DocsDemo theme="inputMenu" :props="demo3" v-slot="{ props }">
        <UInputMenu v-bind="props"></UInputMenu>
      </DocsDemo>
      <DocsDemo theme="inputMenu" :props="demo4" v-slot="{ props }">
        <UInputMenu v-bind="props"></UInputMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Value Key">
      <DocsDemo theme="inputMenu" :props="demo5" v-slot="{ props }">
        <UInputMenu v-bind="props"></UInputMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Multiple">
      <DocsDemo theme="inputMenu" :props="demo6" v-slot="{ props }">
        <UInputMenu v-bind="props"></UInputMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Delete Icon">
      <DocsDemo
        theme="inputMenu"
        :props="demo7"
        :controls="[{ key: 'deleteIcon', label: 'deleteIcon' }]"
        v-slot="{ props }"
      >
        <UInputMenu v-bind="props"></UInputMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Placeholder">
      <DocsDemo
        theme="inputMenu"
        :props="demo8"
        :controls="[{ key: 'placeholder', label: 'placeholder' }]"
        v-slot="{ props }"
      >
        <UInputMenu v-bind="props"></UInputMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Mode">
      <DocsDemo v-slot="{ props }">
        <InputMenuModeExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Content">
      <DocsDemo
        theme="inputMenu"
        :props="demo9"
        :controls="[
          { key: 'content.align', label: 'content.align', items: ['start', 'center', 'end'] },
          { key: 'content.side', label: 'content.side', items: ['right', 'left', 'top', 'bottom'] },
          { key: 'content.sideOffset', label: 'content.sideOffset' },
        ]"
        v-slot="{ props }"
      >
        <UInputMenu v-bind="props"></UInputMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Arrow">
      <DocsDemo theme="inputMenu" :props="demo10" v-slot="{ props }">
        <UInputMenu v-bind="props"></UInputMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Color">
      <DocsDemo
        theme="inputMenu"
        :props="demo11"
        :controls="[
          { key: 'color', label: 'color' },
          { key: 'highlight', label: 'highlight' },
        ]"
        v-slot="{ props }"
      >
        <UInputMenu v-bind="props"></UInputMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Variant">
      <DocsDemo
        theme="inputMenu"
        :props="demo12"
        :controls="[
          { key: 'color', label: 'color' },
          { key: 'variant', label: 'variant' },
          { key: 'highlight', label: 'highlight' },
        ]"
        v-slot="{ props }"
      >
        <UInputMenu v-bind="props"></UInputMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Size">
      <DocsDemo
        theme="inputMenu"
        :props="demo13"
        :controls="[{ key: 'size', label: 'size' }]"
        v-slot="{ props }"
      >
        <UInputMenu v-bind="props"></UInputMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Icon">
      <DocsDemo
        theme="inputMenu"
        :props="demo14"
        :controls="[
          { key: 'icon', label: 'icon' },
          { key: 'size', label: 'size' },
        ]"
        v-slot="{ props }"
      >
        <UInputMenu v-bind="props"></UInputMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Trailing Icon">
      <DocsDemo
        theme="inputMenu"
        :props="demo15"
        :controls="[
          { key: 'trailingIcon', label: 'trailingIcon' },
          { key: 'size', label: 'size' },
        ]"
        v-slot="{ props }"
      >
        <UInputMenu v-bind="props"></UInputMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Selected Icon">
      <DocsDemo
        theme="inputMenu"
        :props="demo16"
        :controls="[
          { key: 'selectedIcon', label: 'selectedIcon' },
          { key: 'size', label: 'size' },
        ]"
        v-slot="{ props }"
      >
        <UInputMenu v-bind="props"></UInputMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Clear">
      <DocsDemo
        theme="inputMenu"
        :props="demo17"
        :controls="[{ key: 'clear', label: 'clear', items: [true, false] }]"
        v-slot="{ props }"
      >
        <UInputMenu v-bind="props"></UInputMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Clear Icon">
      <DocsDemo
        theme="inputMenu"
        :props="demo18"
        :controls="[
          { key: 'clear', label: 'clear', items: [true, false] },
          { key: 'clearIcon', label: 'clearIcon' },
        ]"
        v-slot="{ props }"
      >
        <UInputMenu v-bind="props"></UInputMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Avatar">
      <DocsDemo
        theme="inputMenu"
        :props="demo19"
        :controls="[{ key: 'avatar.src', label: 'avatar.src' }]"
        v-slot="{ props }"
      >
        <UInputMenu v-bind="props"></UInputMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Loading">
      <DocsDemo
        theme="inputMenu"
        :props="demo20"
        :controls="[
          { key: 'loading', label: 'loading' },
          { key: 'trailing', label: 'trailing' },
        ]"
        v-slot="{ props }"
      >
        <UInputMenu v-bind="props"></UInputMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Loading Icon">
      <DocsDemo
        theme="inputMenu"
        :props="demo21"
        :controls="[
          { key: 'loading', label: 'loading' },
          { key: 'loadingIcon', label: 'loadingIcon' },
        ]"
        v-slot="{ props }"
      >
        <UInputMenu v-bind="props"></UInputMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Disabled">
      <DocsDemo
        theme="inputMenu"
        :props="demo22"
        :controls="[{ key: 'disabled', label: 'disabled' }]"
        v-slot="{ props }"
      >
        <UInputMenu v-bind="props"></UInputMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With items type">
      <DocsDemo theme="inputMenu" :props="demo23" v-slot="{ props }">
        <UInputMenu v-bind="props"></UInputMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With icon in items">
      <DocsDemo v-slot="{ props }">
        <InputMenuItemsIconExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With avatar in items">
      <DocsDemo v-slot="{ props }">
        <InputMenuItemsAvatarExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With chip in items">
      <DocsDemo v-slot="{ props }">
        <InputMenuItemsChipExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Control open state">
      <DocsDemo v-slot="{ props }">
        <InputMenuOpenExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Control open state on focus">
      <DocsDemo v-slot="{ props }">
        <InputMenuOpenFocusExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Control search term">
      <DocsDemo v-slot="{ props }">
        <InputMenuSearchTermExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With rotating icon">
      <DocsDemo v-slot="{ props }">
        <InputMenuIconExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With floating label">
      <DocsDemo v-slot="{ props }">
        <InputMenuFloatingLabelExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With create item">
      <DocsDemo v-slot="{ props }">
        <InputMenuCreateItemExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With fetched items">
      <DocsDemo v-slot="{ props }">
        <InputMenuFetchExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With ignore filter">
      <DocsDemo v-slot="{ props }">
        <InputMenuIgnoreFilterExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With filter fields">
      <DocsDemo v-slot="{ props }">
        <InputMenuFilterFieldsExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With virtualization">
      <DocsDemo v-slot="{ props }">
        <InputMenuVirtualizeExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With infinite scroll">
      <DocsDemo overflow-hidden v-slot="{ props }">
        <InputMenuInfiniteScrollExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With full content width">
      <DocsDemo v-slot="{ props }">
        <InputMenuContentWidthExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="As a country picker">
      <DocsDemo v-slot="{ props }">
        <InputMenuCountriesExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
