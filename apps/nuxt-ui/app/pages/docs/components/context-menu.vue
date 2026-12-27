<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import ContextMenuCheckboxItemsExample from "~/docs/examples/context-menu/ContextMenuCheckboxItemsExample.vue";
import ContextMenuColorItemsExample from "~/docs/examples/context-menu/ContextMenuColorItemsExample.vue";
import ContextMenuCustomSlotExample from "~/docs/examples/context-menu/ContextMenuCustomSlotExample.vue";
import ContextMenuOpenExample from "~/docs/examples/context-menu/ContextMenuOpenExample.vue";
const demo1 = {
  items: [
    [
      {
        label: "Appearance",
        children: [
          { label: "System", icon: "i-lucide-monitor" },
          { label: "Light", icon: "i-lucide-sun" },
          { label: "Dark", icon: "i-lucide-moon" },
        ],
      },
    ],
    [
      { label: "Show Sidebar", kbds: ["meta", "s"] },
      { label: "Show Toolbar", kbds: ["shift", "meta", "d"] },
      { label: "Collapse Pinned Tabs", disabled: true },
    ],
    [
      { label: "Refresh the Page" },
      { label: "Clear Cookies and Refresh" },
      { label: "Clear Cache and Refresh" },
      { type: "separator" },
      {
        label: "Developer",
        children: [
          [
            { label: "View Source", kbds: ["meta", "shift", "u"] },
            { label: "Developer Tools", kbds: ["option", "meta", "i"] },
            { label: "Inspect Elements", kbds: ["option", "meta", "c"] },
          ],
          [{ label: "JavaScript Console", kbds: ["option", "meta", "j"] }],
        ],
      },
    ],
  ],
};
const demo2 = {
  items: [
    [
      {
        label: "Appearance",
        children: [
          { label: "System", icon: "i-lucide-monitor" },
          { label: "Light", icon: "i-lucide-sun" },
          { label: "Dark", icon: "i-lucide-moon" },
        ],
      },
    ],
    [
      { label: "Show Sidebar", kbds: ["meta", "s"] },
      { label: "Show Toolbar", kbds: ["shift", "meta", "d"] },
      { label: "Collapse Pinned Tabs", disabled: true },
    ],
    [
      { label: "Refresh the Page" },
      { label: "Clear Cookies and Refresh" },
      { label: "Clear Cache and Refresh" },
      { type: "separator" },
      {
        label: "Developer",
        children: [
          [
            { label: "View Source", kbds: ["meta", "shift", "u"] },
            { label: "Developer Tools", kbds: ["option", "meta", "i"] },
            { label: "Inspect Elements", kbds: ["option", "meta", "c"] },
          ],
          [{ label: "JavaScript Console", kbds: ["option", "meta", "j"] }],
        ],
      },
    ],
  ],
  ui: { content: "w-48" },
};
const demo3 = {
  size: "xl",
  items: [
    { label: "System", icon: "i-lucide-monitor" },
    { label: "Light", icon: "i-lucide-sun" },
    { label: "Dark", icon: "i-lucide-moon" },
  ],
  ui: { content: "w-48" },
};
const demo4 = {
  modal: false,
  items: [
    { label: "System", icon: "i-lucide-monitor" },
    { label: "Light", icon: "i-lucide-sun" },
    { label: "Dark", icon: "i-lucide-moon" },
  ],
  ui: { content: "w-48" },
};
const demo5 = {
  disabled: true,
  items: [
    { label: "System", icon: "i-lucide-monitor" },
    { label: "Light", icon: "i-lucide-sun" },
    { label: "Dark", icon: "i-lucide-moon" },
  ],
  ui: { content: "w-48" },
};
</script>
<template>
  <DocsPage slug="context-menu">
    <DocsSection title="Usage">
      <DocsDemo theme="contextMenu" :props="demo1" v-slot="{ props }">
        <UContextMenu v-bind="props"
          ><div
            class="flex items-center justify-center rounded-md border border-dashed border-accented text-sm aspect-video w-72"
          >
            Right click here
          </div></UContextMenu
        >
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Items">
      <DocsDemo theme="contextMenu" :props="demo2" v-slot="{ props }">
        <UContextMenu v-bind="props"
          ><div
            class="flex items-center justify-center rounded-md border border-dashed border-accented text-sm aspect-video w-72"
          >
            Right click here
          </div></UContextMenu
        >
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Size">
      <DocsDemo
        theme="contextMenu"
        :props="demo3"
        :controls="[{ key: 'size', label: 'size' }]"
        v-slot="{ props }"
      >
        <UContextMenu v-bind="props"
          ><div
            class="flex items-center justify-center rounded-md border border-dashed border-accented text-sm aspect-video w-72"
          >
            Right click here
          </div></UContextMenu
        >
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Modal">
      <DocsDemo
        theme="contextMenu"
        :props="demo4"
        :controls="[{ key: 'modal', label: 'modal' }]"
        v-slot="{ props }"
      >
        <UContextMenu v-bind="props"
          ><div
            class="flex items-center justify-center rounded-md border border-dashed border-accented text-sm aspect-video w-72"
          >
            Right click here
          </div></UContextMenu
        >
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Disabled">
      <DocsDemo
        theme="contextMenu"
        :props="demo5"
        :controls="[{ key: 'disabled', label: 'disabled' }]"
        v-slot="{ props }"
      >
        <UContextMenu v-bind="props"
          ><div
            class="flex items-center justify-center rounded-md border border-dashed border-accented text-sm aspect-video w-72"
          >
            Right click here
          </div></UContextMenu
        >
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With checkbox items">
      <DocsDemo v-slot="{ props }">
        <ContextMenuCheckboxItemsExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With color items">
      <DocsDemo v-slot="{ props }">
        <ContextMenuColorItemsExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Control open state">
      <DocsDemo v-slot="{ props }">
        <ContextMenuOpenExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With custom slot">
      <DocsDemo v-slot="{ props }">
        <ContextMenuCustomSlotExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
