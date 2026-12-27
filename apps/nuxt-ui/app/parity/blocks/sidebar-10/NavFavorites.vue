<script setup lang="ts">
import type { DropdownMenuItem, NavigationMenuItem } from "@nuxt/ui";

const { favorites } = defineProps<{ favorites: { name: string; emoji: string }[] }>();

const items = computed(
  () =>
    [
      { label: "Favorites", type: "label" as const },
      ...favorites.map(({ name, emoji }) => ({
        label: name,
        title: name,
        emoji,
        slot: "favorite" as const,
        // A link to "#" leads to the open page, which would mark it active.
        to: "#",
        active: false,
      })),
      { label: "More", icon: "i-lucide-ellipsis", class: "text-sidebar-foreground/70" },
    ] satisfies NavigationMenuItem[],
);

const mutedIcon = { itemLeadingIcon: "text-muted-foreground" };
const actions: DropdownMenuItem[] = [
  { label: "Remove from Favorites", icon: "i-lucide-star-off", ui: mutedIcon },
  { type: "separator" },
  { label: "Copy Link", icon: "i-lucide-link", ui: mutedIcon },
  { label: "Open in New Tab", icon: "i-lucide-arrow-up-right", ui: mutedIcon },
  { type: "separator" },
  { label: "Delete", icon: "i-lucide-trash-2", ui: mutedIcon },
];
</script>

<template>
  <UNavigationMenu
    orientation="vertical"
    class="group-data-[collapsible=icon]/sidebar:hidden"
    :items="items"
  >
    <template #favorite-leading="{ item }">
      <span>{{ item.emoji }}</span>
    </template>
    <template #favorite-trailing>
      <UDropdownMenu
        :items="actions"
        :content="{ side: 'right', align: 'start' }"
        :ui="{ content: 'w-56 rounded-lg' }"
      >
        <UButton
          color="neutral"
          variant="ghost"
          icon="i-lucide-ellipsis"
          aria-label="More"
          class="group-focus-within:opacity-100 group-hover:opacity-100 aria-expanded:bg-muted aria-expanded:opacity-100 md:opacity-0"
          @click.prevent.stop
        />
      </UDropdownMenu>
    </template>
  </UNavigationMenu>
</template>
