<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui";

import SidebarDemo from "~/examples/sidebar/Demo.vue";

const open = ref(true);

const projects: NavigationMenuItem[] = [
  { label: "Design Engineering", icon: "i-lucide-folder", to: "/components/card", active: true },
  { label: "Sales & Marketing", icon: "i-lucide-chart-pie", to: "/components/chart" },
  { label: "Travel", icon: "i-lucide-map", to: "/components/badge" },
];

const help: NavigationMenuItem[] = [
  { label: "Support", icon: "i-lucide-life-buoy" },
  { label: "Feedback", icon: "i-lucide-send", disabled: true },
];

const projectGroup: NavigationMenuItem[] = [{ label: "Projects", type: "label" }, ...projects];

const submenuItems: NavigationMenuItem[] = [
  {
    label: "Playground",
    icon: "i-lucide-folder",
    to: "/components/badge",
    defaultOpen: true,
    children: [
      { label: "History", to: "/components/card", active: true },
      { label: "Starred", to: "/components/card" },
    ],
  },
  {
    label: "Models",
    icon: "i-lucide-chart-pie",
    to: "/components/badge",
    children: [{ label: "Genesis", to: "/components/card" }],
  },
];

const badgeItems: NavigationMenuItem[] = [
  { label: "Mail", type: "label" },
  { label: "Inbox", icon: "i-lucide-send", to: "/components/card", active: true, badge: "24" },
  { label: "Support", icon: "i-lucide-life-buoy", to: "/components/badge", badge: "3" },
];
</script>

<!-- Nuxt UI has no SidebarProvider and no SidebarInset: the page brings the elements around the
     sidebar. `contain-layout` holds the fixed sidebar inside its example. -->
<template>
  <ComponentPage slug="sidebar">
    <Example name="Demo" docs="sidebar-demo">
      <SidebarDemo />
    </Example>
    <Example name="Separator">
      <div class="flex h-96 w-full overflow-hidden contain-layout">
        <USidebar collapsible="none">
          <UNavigationMenu orientation="vertical" :items="[projects, help]" />
        </USidebar>
      </div>
    </Example>
    <!-- An item with both `to` and `children` gets a toggle beside its link. -->
    <Example name="Submenu">
      <div class="flex h-96 w-full overflow-hidden contain-layout">
        <USidebar collapsible="none">
          <UNavigationMenu
            orientation="vertical"
            trailing-icon="i-lucide-chevron-right"
            :items="submenuItems"
            :ui="{ linkTrailingIcon: 'group-data-[state=open]:rotate-90' }"
          />
        </USidebar>
      </div>
    </Example>
    <Example name="Badge">
      <div class="flex h-96 w-full overflow-hidden contain-layout">
        <USidebar collapsible="none">
          <UNavigationMenu orientation="vertical" :items="badgeItems" />
        </USidebar>
      </div>
    </Example>
    <Example name="Floating">
      <div class="flex h-96 w-full overflow-hidden contain-layout">
        <USidebar variant="floating" collapsible="icon" rail :ui="{ container: 'h-full' }">
          <template #default="{ state }">
            <UNavigationMenu
              orientation="vertical"
              :collapsed="state === 'collapsed'"
              :items="projectGroup"
            />
          </template>
        </USidebar>
        <main class="relative flex w-full flex-1 flex-col bg-default" />
      </div>
    </Example>
    <Example name="Inset">
      <div
        class="flex h-96 w-full overflow-hidden contain-layout has-data-[variant=inset]:bg-sidebar"
      >
        <USidebar v-model:open="open" variant="inset" :ui="{ container: 'h-full' }">
          <UNavigationMenu orientation="vertical" :items="projectGroup" />
        </USidebar>
        <main
          class="relative flex w-full flex-1 flex-col bg-default md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:rounded-2xl md:peer-data-[variant=inset]:shadow-sm md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ml-2"
        >
          <header class="flex h-12 items-center px-4">
            <UButton
              color="neutral"
              variant="ghost"
              size="sm"
              icon="i-lucide-panel-left"
              aria-label="Toggle Sidebar"
              @click="open = !open"
            />
          </header>
        </main>
      </div>
    </Example>
    <Example name="Right">
      <div class="flex h-96 w-full overflow-hidden contain-layout">
        <main class="relative flex w-full flex-1 flex-col bg-default" />
        <USidebar side="right" rail :ui="{ container: 'h-full' }">
          <UNavigationMenu orientation="vertical" :items="projectGroup" />
        </USidebar>
      </div>
    </Example>
    <Example
      name="Size"
      no-counterpart="Nuxt UI's NavigationMenu has one size and no outline variant."
    />
  </ComponentPage>
</template>
