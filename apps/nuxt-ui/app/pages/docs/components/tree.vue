<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import TreeCheckboxItemsExample from "~/docs/examples/tree/TreeCheckboxItemsExample.vue";
import TreeCustomSlotExample from "~/docs/examples/tree/TreeCustomSlotExample.vue";
import TreeDragAndDropExample from "~/docs/examples/tree/TreeDragAndDropExample.vue";
import TreeExpandedExample from "~/docs/examples/tree/TreeExpandedExample.vue";
import TreeModelValueExample from "~/docs/examples/tree/TreeModelValueExample.vue";
import TreeOnSelectExample from "~/docs/examples/tree/TreeOnSelectExample.vue";
import TreeOnToggleExample from "~/docs/examples/tree/TreeOnToggleExample.vue";
import TreeVirtualizeExample from "~/docs/examples/tree/TreeVirtualizeExample.vue";
const demo1 = {
  items: [
    {
      label: "app/",
      defaultExpanded: true,
      children: [
        {
          label: "composables/",
          children: [
            { label: "useAuth.ts", icon: "i-vscode-icons-file-type-typescript" },
            { label: "useUser.ts", icon: "i-vscode-icons-file-type-typescript" },
          ],
        },
        {
          label: "components/",
          defaultExpanded: true,
          children: [
            { label: "Card.vue", icon: "i-vscode-icons-file-type-vue" },
            { label: "Button.vue", icon: "i-vscode-icons-file-type-vue" },
          ],
        },
      ],
    },
    { label: "app.vue", icon: "i-vscode-icons-file-type-vue" },
    { label: "nuxt.config.ts", icon: "i-vscode-icons-file-type-nuxt" },
  ],
  class: "w-60",
};
const demo2 = {
  items: [
    {
      label: "app/",
      defaultExpanded: true,
      children: [
        {
          label: "composables/",
          children: [
            { label: "useAuth.ts", icon: "i-vscode-icons-file-type-typescript" },
            { label: "useUser.ts", icon: "i-vscode-icons-file-type-typescript" },
          ],
        },
        {
          label: "components/",
          defaultExpanded: true,
          children: [
            { label: "Card.vue", icon: "i-vscode-icons-file-type-vue" },
            { label: "Button.vue", icon: "i-vscode-icons-file-type-vue" },
          ],
        },
      ],
    },
    { label: "app.vue", icon: "i-vscode-icons-file-type-vue" },
    { label: "nuxt.config.ts", icon: "i-vscode-icons-file-type-nuxt" },
  ],
  class: "w-60",
};
const demo3 = {
  multiple: true,
  items: [
    {
      label: "app/",
      defaultExpanded: true,
      children: [
        {
          label: "composables/",
          children: [
            { label: "useAuth.ts", icon: "i-vscode-icons-file-type-typescript" },
            { label: "useUser.ts", icon: "i-vscode-icons-file-type-typescript" },
          ],
        },
        {
          label: "components/",
          defaultExpanded: true,
          children: [
            { label: "Card.vue", icon: "i-vscode-icons-file-type-vue" },
            { label: "Button.vue", icon: "i-vscode-icons-file-type-vue" },
          ],
        },
      ],
    },
    { label: "app.vue", icon: "i-vscode-icons-file-type-vue" },
    { label: "nuxt.config.ts", icon: "i-vscode-icons-file-type-nuxt" },
  ],
  class: "w-60",
};
const demo4 = {
  nested: false,
  items: [
    {
      label: "app/",
      defaultExpanded: true,
      children: [
        {
          label: "composables/",
          children: [
            { label: "useAuth.ts", icon: "i-vscode-icons-file-type-typescript" },
            { label: "useUser.ts", icon: "i-vscode-icons-file-type-typescript" },
          ],
        },
        {
          label: "components/",
          defaultExpanded: true,
          children: [
            { label: "Card.vue", icon: "i-vscode-icons-file-type-vue" },
            { label: "Button.vue", icon: "i-vscode-icons-file-type-vue" },
          ],
        },
      ],
    },
    { label: "app.vue", icon: "i-vscode-icons-file-type-vue" },
    { label: "nuxt.config.ts", icon: "i-vscode-icons-file-type-nuxt" },
  ],
  class: "w-60",
};
const demo5 = {
  color: "neutral",
  items: [
    {
      label: "app/",
      defaultExpanded: true,
      children: [
        {
          label: "composables/",
          children: [
            { label: "useAuth.ts", icon: "i-vscode-icons-file-type-typescript" },
            { label: "useUser.ts", icon: "i-vscode-icons-file-type-typescript" },
          ],
        },
        {
          label: "components/",
          defaultExpanded: true,
          children: [
            { label: "Card.vue", icon: "i-vscode-icons-file-type-vue" },
            { label: "Button.vue", icon: "i-vscode-icons-file-type-vue" },
          ],
        },
      ],
    },
    { label: "app.vue", icon: "i-vscode-icons-file-type-vue" },
    { label: "nuxt.config.ts", icon: "i-vscode-icons-file-type-nuxt" },
  ],
  class: "w-60",
};
const demo6 = {
  size: "xl",
  items: [
    {
      label: "app/",
      defaultExpanded: true,
      children: [
        {
          label: "composables/",
          children: [
            { label: "useAuth.ts", icon: "i-vscode-icons-file-type-typescript" },
            { label: "useUser.ts", icon: "i-vscode-icons-file-type-typescript" },
          ],
        },
        {
          label: "components/",
          defaultExpanded: true,
          children: [
            { label: "Card.vue", icon: "i-vscode-icons-file-type-vue" },
            { label: "Button.vue", icon: "i-vscode-icons-file-type-vue" },
          ],
        },
      ],
    },
    { label: "app.vue", icon: "i-vscode-icons-file-type-vue" },
    { label: "nuxt.config.ts", icon: "i-vscode-icons-file-type-nuxt" },
  ],
  class: "w-60",
};
const demo7 = {
  trailingIcon: "i-lucide-arrow-down",
  items: [
    {
      label: "app/",
      defaultExpanded: true,
      children: [
        {
          label: "composables/",
          trailingIcon: "i-lucide-chevron-down",
          children: [
            { label: "useAuth.ts", icon: "i-vscode-icons-file-type-typescript" },
            { label: "useUser.ts", icon: "i-vscode-icons-file-type-typescript" },
          ],
        },
        {
          label: "components/",
          defaultExpanded: true,
          children: [
            { label: "Card.vue", icon: "i-vscode-icons-file-type-vue" },
            { label: "Button.vue", icon: "i-vscode-icons-file-type-vue" },
          ],
        },
      ],
    },
    { label: "app.vue", icon: "i-vscode-icons-file-type-vue" },
    { label: "nuxt.config.ts", icon: "i-vscode-icons-file-type-nuxt" },
  ],
  class: "w-60",
};
const demo8 = {
  expandedIcon: "i-lucide-book-open",
  collapsedIcon: "i-lucide-book",
  items: [
    {
      label: "app/",
      defaultExpanded: true,
      children: [
        {
          label: "composables/",
          children: [
            { label: "useAuth.ts", icon: "i-vscode-icons-file-type-typescript" },
            { label: "useUser.ts", icon: "i-vscode-icons-file-type-typescript" },
          ],
        },
        {
          label: "components/",
          defaultExpanded: true,
          children: [
            { label: "Card.vue", icon: "i-vscode-icons-file-type-vue" },
            { label: "Button.vue", icon: "i-vscode-icons-file-type-vue" },
          ],
        },
      ],
    },
    { label: "app.vue", icon: "i-vscode-icons-file-type-vue" },
    { label: "nuxt.config.ts", icon: "i-vscode-icons-file-type-nuxt" },
  ],
  class: "w-60",
};
const demo9 = {
  disabled: true,
  items: [
    {
      label: "app",
      icon: "i-lucide-folder",
      defaultExpanded: true,
      children: [
        {
          label: "composables",
          icon: "i-lucide-folder",
          children: [
            { label: "useAuth.ts", icon: "i-vscode-icons-file-type-typescript" },
            { label: "useUser.ts", icon: "i-vscode-icons-file-type-typescript" },
          ],
        },
        {
          label: "components",
          icon: "i-lucide-folder",
          children: [
            {
              label: "Home",
              icon: "i-lucide-folder",
              children: [
                { label: "Card.vue", icon: "i-vscode-icons-file-type-vue" },
                { label: "Button.vue", icon: "i-vscode-icons-file-type-vue" },
              ],
            },
          ],
        },
      ],
    },
    { label: "app.vue", icon: "i-vscode-icons-file-type-vue" },
    { label: "nuxt.config.ts", icon: "i-vscode-icons-file-type-nuxt" },
  ],
  class: "w-60",
};
const demo10 = { class: "w-60" };
const demo11 = { class: "w-60" };
const demo12 = { class: "w-60" };
const demo13 = { class: "w-60" };
const demo14 = { class: "w-60" };
const demo15 = { class: "w-60" };
const demo16 = { class: "w-60" };
</script>
<template>
  <DocsPage slug="tree">
    <DocsSection title="Usage">
      <DocsDemo theme="tree" :props="demo1" v-slot="{ props }">
        <UTree v-bind="props"></UTree>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Items">
      <DocsDemo theme="tree" :props="demo2" v-slot="{ props }">
        <UTree v-bind="props"></UTree>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Multiple">
      <DocsDemo
        theme="tree"
        :props="demo3"
        :controls="[{ key: 'multiple', label: 'multiple' }]"
        v-slot="{ props }"
      >
        <UTree v-bind="props"></UTree>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Nested">
      <DocsDemo
        theme="tree"
        :props="demo4"
        :controls="[{ key: 'nested', label: 'nested' }]"
        v-slot="{ props }"
      >
        <UTree v-bind="props"></UTree>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Color">
      <DocsDemo
        theme="tree"
        :props="demo5"
        :controls="[{ key: 'color', label: 'color' }]"
        v-slot="{ props }"
      >
        <UTree v-bind="props"></UTree>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Size">
      <DocsDemo
        theme="tree"
        :props="demo6"
        :controls="[{ key: 'size', label: 'size' }]"
        v-slot="{ props }"
      >
        <UTree v-bind="props"></UTree>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Trailing Icon">
      <DocsDemo
        theme="tree"
        :props="demo7"
        :controls="[{ key: 'trailingIcon', label: 'trailingIcon' }]"
        v-slot="{ props }"
      >
        <UTree v-bind="props"></UTree>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Expanded Icon">
      <DocsDemo
        theme="tree"
        :props="demo8"
        :controls="[
          { key: 'expandedIcon', label: 'expandedIcon' },
          { key: 'collapsedIcon', label: 'collapsedIcon' },
        ]"
        v-slot="{ props }"
      >
        <UTree v-bind="props"></UTree>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Disabled">
      <DocsDemo
        theme="tree"
        :props="demo9"
        :controls="[{ key: 'disabled', label: 'disabled' }]"
        v-slot="{ props }"
      >
        <UTree v-bind="props"></UTree>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Control selected item(s)">
      <DocsDemo :props="demo10" v-slot="{ props }">
        <TreeModelValueExample v-bind="props" />
      </DocsDemo>
      <DocsDemo :props="demo11" v-slot="{ props }">
        <TreeOnSelectExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Control expanded items">
      <DocsDemo :props="demo12" v-slot="{ props }">
        <TreeExpandedExample v-bind="props" />
      </DocsDemo>
      <DocsDemo :props="demo13" v-slot="{ props }">
        <TreeOnToggleExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With checkbox in items">
      <DocsDemo :props="demo14" v-slot="{ props }">
        <TreeCheckboxItemsExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With drag and drop">
      <DocsDemo v-slot="{ props }">
        <TreeDragAndDropExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With virtualization">
      <DocsDemo :props="demo15" v-slot="{ props }">
        <TreeVirtualizeExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With custom slot">
      <DocsDemo :props="demo16" v-slot="{ props }">
        <TreeCustomSlotExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
