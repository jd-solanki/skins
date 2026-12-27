<script setup lang="ts">
import type { NavigationMenuItem, SidebarProps } from "@nuxt/ui";

import NavDocuments from "./NavDocuments.vue";
import NavMain from "./NavMain.vue";
import NavSecondary from "./NavSecondary.vue";
import NavUser from "./NavUser.vue";

defineProps<{ variant?: SidebarProps["variant"] }>();
const open = defineModel<boolean>("open");

const user = { name: "shadcn", email: "m@example.com", avatar: "/avatars/shadcn.jpg" };

/** A link to "#" leads to the open page, which would mark it active. */
const link = { to: "#", active: false };

const company: NavigationMenuItem[] = [
  {
    label: "Acme Inc.",
    icon: "i-lucide-command",
    ...link,
    class: "p-1.5!",
    ui: { linkLeadingIcon: "size-5!", linkLabel: "text-base font-semibold" },
  },
];

const navMain: NavigationMenuItem[] = [
  { label: "Dashboard", icon: "i-lucide-layout-dashboard" },
  { label: "Lifecycle", icon: "i-lucide-list" },
  { label: "Analytics", icon: "i-lucide-chart-bar" },
  { label: "Projects", icon: "i-lucide-folder" },
  { label: "Team", icon: "i-lucide-users" },
];

const documents: NavigationMenuItem[] = [
  { label: "Data Library", icon: "i-lucide-database", ...link },
  { label: "Reports", icon: "i-lucide-file-chart-column", ...link },
  { label: "Word Assistant", icon: "i-lucide-file", ...link },
];

const navSecondary: NavigationMenuItem[] = [
  { label: "Settings", icon: "i-lucide-settings-2", ...link },
  { label: "Get Help", icon: "i-lucide-circle-help", ...link },
  { label: "Search", icon: "i-lucide-search", ...link },
];
</script>

<template>
  <USidebar
    v-model:open="open"
    collapsible="offcanvas"
    :variant="variant"
    style="--sidebar-width: calc(var(--spacing) * 72)"
  >
    <template #header>
      <UNavigationMenu orientation="vertical" :items="company" />
    </template>

    <NavMain :items="navMain" />
    <NavDocuments :items="documents" />
    <NavSecondary :items="navSecondary" class="mt-auto" />

    <template #footer>
      <NavUser :user="user" />
    </template>
  </USidebar>
</template>
