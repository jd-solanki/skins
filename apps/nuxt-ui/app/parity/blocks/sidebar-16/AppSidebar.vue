<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui";

import NavProjects from "~/parity/blocks/sidebar-16/NavProjects.vue";
import NavUser from "~/parity/blocks/sidebar-16/NavUser.vue";

const open = defineModel<boolean>("open");

const user = { name: "shadcn", email: "m@example.com", avatar: "/avatars/shadcn.jpg" };

/** A link to "#" leads to the open page, which would mark it active. */
const link = { to: "#", active: false };

const navMain: NavigationMenuItem[] = [
  { label: "Platform", type: "label" },
  {
    label: "Playground",
    icon: "i-lucide-square-terminal",
    ...link,
    defaultOpen: true,
    children: links("History", "Starred", "Settings"),
  },
  {
    label: "Models",
    icon: "i-lucide-bot",
    ...link,
    children: links("Genesis", "Explorer", "Quantum"),
  },
  {
    label: "Documentation",
    icon: "i-lucide-book-open",
    ...link,
    children: links("Introduction", "Get Started", "Tutorials", "Changelog"),
  },
  {
    label: "Settings",
    icon: "i-lucide-settings-2",
    ...link,
    children: links("General", "Team", "Billing", "Limits"),
  },
];

const projects = [
  { label: "Design Engineering", icon: "i-lucide-frame" },
  { label: "Sales & Marketing", icon: "i-lucide-chart-pie" },
  { label: "Travel", icon: "i-lucide-map" },
];

const navSecondary: NavigationMenuItem[] = [
  { label: "Support", icon: "i-lucide-life-buoy", ...link },
  { label: "Feedback", icon: "i-lucide-send", ...link },
];

function links(...labels: string[]): NavigationMenuItem[] {
  return labels.map((label) => ({ label, ...link }));
}
</script>

<template>
  <USidebar
    v-model:open="open"
    :ui="{ container: 'top-(--header-height) h-[calc(100svh-var(--header-height))]!' }"
  >
    <template #header>
      <UButton block color="neutral" variant="ghost" to="#">
        <template #leading>
          <div
            class="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground"
          >
            <UIcon name="i-lucide-terminal" class="size-4" />
          </div>
        </template>
        <div class="grid flex-1 text-left text-sm leading-tight">
          <span class="truncate font-medium">Acme Inc</span>
          <span class="truncate text-xs">Enterprise</span>
        </div>
      </UButton>
    </template>

    <UNavigationMenu
      orientation="vertical"
      trailing-icon="i-lucide-chevron-right"
      :items="navMain"
      :ui="{ linkTrailingIcon: 'group-data-[state=open]:rotate-90' }"
    />
    <NavProjects :projects="projects" />
    <UNavigationMenu orientation="vertical" class="mt-auto" :items="navSecondary" />

    <template #footer>
      <NavUser :user="user" />
    </template>
  </USidebar>
</template>
