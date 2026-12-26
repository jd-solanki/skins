<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui";

const open = ref(true);
const iconOpen = ref(false);

const teamItems: NavigationMenuItem[] = [
  {
    label: "Acme Inc",
    icon: "i-lucide-gallery-vertical-end",
    trailingIcon: "i-lucide-chevrons-up-down",
  },
];

const userItems: NavigationMenuItem[] = [
  { label: "Username", trailingIcon: "i-lucide-chevron-up" },
];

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

const groups: NavigationMenuItem[] = [...projectGroup, { label: "Help", type: "label" }, ...help];

const submenuItems: NavigationMenuItem[] = [
  {
    label: "Playground",
    icon: "i-lucide-folder",
    defaultOpen: true,
    children: [
      { label: "History", to: "/components/card", active: true },
      { label: "Starred", to: "/components/badge" },
    ],
  },
  {
    label: "Models",
    icon: "i-lucide-chart-pie",
    children: [{ label: "Genesis", to: "/components/button" }],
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
    <Example name="Default">
      <div class="flex h-96 w-full overflow-hidden contain-layout">
        <USidebar v-model:open="open" :ui="{ container: 'h-full' }">
          <template #header>
            <UNavigationMenu orientation="vertical" :items="teamItems" />
          </template>
          <UNavigationMenu orientation="vertical" :items="projectGroup" />
          <template #footer>
            <UNavigationMenu orientation="vertical" :items="userItems" />
          </template>
        </USidebar>
        <main class="relative flex w-full flex-1 flex-col bg-default">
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
    <Example name="Groups">
      <div class="flex h-96 w-full overflow-hidden contain-layout">
        <USidebar collapsible="none">
          <UNavigationMenu orientation="vertical" :items="groups" />
        </USidebar>
      </div>
    </Example>
    <Example name="Separator">
      <div class="flex h-96 w-full overflow-hidden contain-layout">
        <USidebar collapsible="none">
          <UNavigationMenu orientation="vertical" :items="[projects, help]" />
        </USidebar>
      </div>
    </Example>
    <Example name="Submenu">
      <div class="flex h-96 w-full overflow-hidden contain-layout">
        <USidebar collapsible="none">
          <UNavigationMenu orientation="vertical" :items="submenuItems" />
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
        <USidebar variant="floating" rail :ui="{ container: 'h-full' }">
          <UNavigationMenu orientation="vertical" :items="projectGroup" />
        </USidebar>
        <main class="relative flex w-full flex-1 flex-col bg-default" />
      </div>
    </Example>
    <Example name="Inset">
      <div class="flex h-96 w-full overflow-hidden bg-sidebar contain-layout">
        <USidebar variant="inset" :ui="{ container: 'h-full' }">
          <UNavigationMenu orientation="vertical" :items="projectGroup" />
        </USidebar>
        <main
          class="relative m-2 ms-0 flex w-full flex-1 flex-col rounded-2xl bg-default shadow-sm"
        />
      </div>
    </Example>
    <Example name="Icon">
      <div class="flex h-96 w-full overflow-hidden contain-layout">
        <USidebar v-model:open="iconOpen" collapsible="icon" rail :ui="{ container: 'h-full' }">
          <template #default="{ state }">
            <UNavigationMenu
              orientation="vertical"
              :collapsed="state === 'collapsed'"
              tooltip
              :items="groups"
            />
          </template>
        </USidebar>
        <main class="relative flex w-full flex-1 flex-col bg-default">
          <header class="flex h-12 items-center px-4">
            <UButton
              color="neutral"
              variant="ghost"
              size="sm"
              icon="i-lucide-panel-left"
              aria-label="Toggle Sidebar"
              @click="iconOpen = !iconOpen"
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
      name="Menu Action"
      no-counterpart="Nuxt UI's NavigationMenu has no action beside an item. Its trailing slot sits inside the link, where a second button is not valid HTML."
    />
    <Example
      name="Size"
      no-counterpart="Nuxt UI's NavigationMenu has one size and no outline variant."
    />
  </ComponentPage>
</template>
