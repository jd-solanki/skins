<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui";

interface WorkspacePage {
  name: string;
  emoji: string;
}

const { workspaces } = defineProps<{
  workspaces: (WorkspacePage & { pages: WorkspacePage[] })[];
}>();

/** Nuxt UI looks for slot names only in the items of the first level, so the pages' one is named here. */
type Item = NavigationMenuItem & ({ slot: "workspace" } | { slot: "page" } | { slot?: undefined });

const items = computed<Item[]>(() => [
  { label: "Workspaces", type: "label" },
  ...workspaces.map((workspace) => ({
    ...toLink(workspace),
    slot: "workspace" as const,
    children: workspace.pages.map((page) => ({ ...toLink(page), slot: "page" })),
  })),
  { label: "More", icon: "i-lucide-ellipsis", class: "text-sidebar-foreground/70" },
]);

/** A link to "#" leads to the open page, which would mark it active. */
function toLink({ name, emoji }: WorkspacePage) {
  return { label: name, emoji, to: "#", active: false };
}
</script>

<template>
  <UNavigationMenu orientation="vertical" :items="items">
    <template #workspace-leading="{ item }">
      <span>{{ item.emoji }}</span>
    </template>
    <template #page-leading="{ item }">
      <span>{{ item.emoji }}</span>
    </template>
    <!-- This slot sits in the menu's own toggle, so a click on the first button opens the submenu. -->
    <template #workspace-trailing>
      <UButton
        color="neutral"
        variant="ghost"
        icon="i-lucide-chevron-right"
        aria-label="Toggle"
        class="absolute left-2 bg-sidebar-accent text-sidebar-accent-foreground group-focus-within:opacity-100 group-hover:opacity-100 group-aria-expanded:rotate-90 group-aria-expanded:opacity-100 md:opacity-0"
      />
      <UButton
        color="neutral"
        variant="ghost"
        icon="i-lucide-plus"
        aria-label="Add page"
        class="group-focus-within:opacity-100 group-hover:opacity-100 md:opacity-0"
        @click.prevent.stop
      />
    </template>
  </UNavigationMenu>
</template>
