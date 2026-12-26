<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui";

const { workspaces } = defineProps<{
  workspaces: { name: string; emoji: string; pages: { name: string; emoji: string }[] }[];
}>();

/** A link to "#" leads to the open page, which would mark it active. */
const link = { to: "#", active: false };

const openWorkspaces = ref<string[]>([]);

/** Nuxt UI types no slots of children, so the pages take the default one. "More" has a slot of its
 *  own, never filled, to keep its icon. */
const items = computed(
  () =>
    [
      { label: "Workspaces", type: "label" as const },
      ...workspaces.map(({ name, emoji, pages }) => ({
        label: name,
        value: name,
        emoji,
        ...link,
        slot: "workspace" as const,
        children: pages.map((page) => ({
          label: page.name,
          emoji: page.emoji,
          ...link,
        })),
      })),
      {
        label: "More",
        icon: "i-lucide-ellipsis",
        slot: "more" as const,
        class: "text-sidebar-foreground/70",
        ui: { linkLeadingIcon: "text-sidebar-foreground/70" },
      },
    ] satisfies NavigationMenuItem[],
);

function toggle(name: string) {
  openWorkspaces.value = openWorkspaces.value.includes(name)
    ? openWorkspaces.value.filter((open) => open !== name)
    : [...openWorkspaces.value, name];
}
</script>

<!-- shadcn/ui's toggle covers the emoji. Nuxt UI puts its own at the end, where the plus is. -->
<template>
  <UNavigationMenu
    v-model="openWorkspaces"
    orientation="vertical"
    :items="items"
    :ui="{ item: 'group/item' }"
  >
    <template #workspace-leading="{ item }">
      <span>{{ item.emoji }}</span>
      <UButton
        color="neutral"
        variant="ghost"
        icon="i-lucide-chevron-right"
        :aria-label="`Toggle ${item.label}`"
        :aria-expanded="openWorkspaces.includes(item.label!)"
        class="absolute left-2 bg-sidebar-accent text-sidebar-accent-foreground group-focus-within/item:opacity-100 group-hover/item:opacity-100 aria-expanded:rotate-90 aria-expanded:opacity-100 md:opacity-0"
        @click.prevent.stop="toggle(item.label!)"
      />
    </template>
    <template #workspace-trailing>
      <UButton
        color="neutral"
        variant="ghost"
        icon="i-lucide-plus"
        aria-label="Add page"
        class="group-focus-within/item:opacity-100 group-hover/item:opacity-100 md:opacity-0"
        @click.prevent.stop
      />
    </template>
    <template #item-leading="{ item }">
      <span v-if="'emoji' in item">{{ item.emoji }}</span>
    </template>
  </UNavigationMenu>
</template>
