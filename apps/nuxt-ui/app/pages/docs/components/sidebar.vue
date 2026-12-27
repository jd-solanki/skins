<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import SidebarChatExample from "~/docs/examples/sidebar/SidebarChatExample.vue";
import SidebarExample from "~/docs/examples/sidebar/SidebarExample.vue";
import SidebarHeaderExample from "~/docs/examples/sidebar/SidebarHeaderExample.vue";
import SidebarOpenExample from "~/docs/examples/sidebar/SidebarOpenExample.vue";
import SidebarPersistExample from "~/docs/examples/sidebar/SidebarPersistExample.vue";
import SidebarPropsExample from "~/docs/examples/sidebar/SidebarPropsExample.vue";
import SidebarWidthExample from "~/docs/examples/sidebar/SidebarWidthExample.vue";
const demo1 = { variant: "inset" };
const demo2 = { collapsible: "icon", variant: "sidebar" };
const demo3 = { side: "right" };
const demo4 = { title: "Navigation", ui: { container: "h-full" } };
const demo5 = {
  title: "Navigation",
  description: "Browse your workspace",
  ui: { container: "h-full" },
};
const demo6 = { rail: true, collapsible: "icon", title: "Navigation", "ui.container": "h-full" };
const demo7 = {
  close: true,
  rail: true,
  collapsible: "icon",
  title: "Navigation",
  ui: { container: "h-full" },
};
const demo8 = {
  close: true,
  closeIcon: "i-lucide-panel-right-close",
  rail: true,
  collapsible: "icon",
  side: "right",
  title: "Navigation",
  ui: { container: "h-full" },
};
const demo9 = { class: "w-full", mode: "slideover" };
</script>
<template>
  <DocsPage slug="sidebar">
    <DocsSection title="Usage">
      <DocsDemo
        frame-class="!p-0 !justify-start h-[500px] contain-[paint] transform-gpu"
        overflow-hidden
        v-slot="{ props }"
      >
        <SidebarExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Variant">
      <DocsDemo
        :props="demo1"
        :controls="[{ key: 'variant', label: 'variant', items: ['sidebar', 'floating', 'inset'] }]"
        frame-class="!p-0 !justify-start h-[500px] contain-[paint] transform-gpu"
        overflow-hidden
        v-slot="{ props }"
      >
        <SidebarPropsExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Collapsible">
      <DocsDemo
        :props="demo2"
        :controls="[
          { key: 'collapsible', label: 'collapsible', items: ['offcanvas', 'icon', 'none'] },
          { key: 'variant', label: 'variant', items: ['sidebar', 'floating', 'inset'] },
        ]"
        frame-class="!p-0 !justify-start h-[500px] contain-[paint] transform-gpu"
        overflow-hidden
        v-slot="{ props }"
      >
        <SidebarPropsExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Side">
      <DocsDemo
        :props="demo3"
        :controls="[{ key: 'side', label: 'side', items: ['left', 'right'] }]"
        frame-class="!p-0 !justify-start h-[500px] contain-[paint] transform-gpu"
        overflow-hidden
        v-slot="{ props }"
      >
        <SidebarPropsExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Title">
      <DocsDemo
        theme="sidebar"
        :props="demo4"
        :controls="[{ key: 'title', label: 'title' }]"
        frame-class="!p-0 !justify-start h-[500px] contain-[paint] transform-gpu"
        v-slot="{ props }"
      >
        <USidebar v-bind="props"><Placeholder class="h-full"></Placeholder></USidebar>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Description">
      <DocsDemo
        theme="sidebar"
        :props="demo5"
        :controls="[{ key: 'description', label: 'description' }]"
        frame-class="!p-0 !justify-start h-[500px] contain-[paint] transform-gpu"
        v-slot="{ props }"
      >
        <USidebar v-bind="props"><Placeholder class="h-full"></Placeholder></USidebar>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Rail">
      <DocsDemo
        theme="sidebar"
        :props="demo6"
        :controls="[
          { key: 'rail', label: 'rail' },
          { key: 'collapsible', label: 'collapsible' },
        ]"
        frame-class="!p-0 !justify-start h-[500px] contain-[paint] transform-gpu"
        v-slot="{ props }"
      >
        <USidebar v-bind="props"><Placeholder class="h-full"></Placeholder></USidebar>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Close">
      <DocsDemo
        theme="sidebar"
        :props="demo7"
        :controls="[
          { key: 'close', label: 'close', items: [true, false] },
          { key: 'collapsible', label: 'collapsible' },
        ]"
        frame-class="!p-0 !justify-start h-[500px] contain-[paint] transform-gpu"
        v-slot="{ props }"
      >
        <USidebar v-bind="props"><Placeholder class="h-full"></Placeholder></USidebar>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Close Icon">
      <DocsDemo
        theme="sidebar"
        :props="demo8"
        :controls="[
          { key: 'closeIcon', label: 'closeIcon' },
          { key: 'collapsible', label: 'collapsible' },
        ]"
        frame-class="!p-0 !justify-start h-[500px] contain-[paint] transform-gpu"
        v-slot="{ props }"
      >
        <USidebar v-bind="props"><Placeholder class="h-full"></Placeholder></USidebar>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Mode">
      <DocsDemo
        :props="demo9"
        :controls="[{ key: 'mode', label: 'mode', items: ['modal', 'slideover', 'drawer'] }]"
        frame-class="!p-0"
        v-slot="{ props }"
      >
        <DocsFrame name="sidebar-mode-example" :query="props" style="height: 500px" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Control open state">
      <DocsDemo
        frame-class="!p-0 !justify-start h-[500px] contain-[paint] transform-gpu"
        overflow-hidden
        v-slot="{ props }"
      >
        <SidebarOpenExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Persist open state">
      <DocsDemo
        frame-class="!p-0 !justify-start h-[500px] contain-[paint] transform-gpu"
        overflow-hidden
        v-slot="{ props }"
      >
        <SidebarPersistExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With custom width">
      <DocsDemo
        frame-class="!p-0 !justify-start h-[500px] contain-[paint] transform-gpu"
        overflow-hidden
        v-slot="{ props }"
      >
        <SidebarWidthExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With header">
      <DocsDemo
        frame-class="!p-0 !justify-start h-[500px] contain-[paint] transform-gpu"
        overflow-hidden
        v-slot="{ props }"
      >
        <SidebarHeaderExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With AI chat">
      <DocsDemo
        frame-class="!p-0 !justify-start h-[500px] contain-[paint] transform-gpu"
        overflow-hidden
        v-slot="{ props }"
      >
        <SidebarChatExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
