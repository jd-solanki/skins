<script setup lang="ts">
import type { DropdownMenuItem, NavigationMenuItem } from "@nuxt/ui";

import { useMediaQuery } from "~/parity/examples/drawer/useMediaQuery";

const { items } = defineProps<{ items: NavigationMenuItem[] }>();

const isMobile = useMediaQuery("(max-width: 767px)");

const menu = computed<NavigationMenuItem[]>(() => [
  { label: "Documents", type: "label" },
  ...items.map((item) => ({ ...item, slot: "document" as const })),
  {
    label: "More",
    icon: "i-lucide-ellipsis",
    class: "text-sidebar-foreground/70",
    ui: { linkLeadingIcon: "text-sidebar-foreground/70" },
  },
]);

const actions: DropdownMenuItem[] = [
  { label: "Open", icon: "i-lucide-folder" },
  { label: "Share", icon: "i-lucide-share" },
  { type: "separator" },
  { label: "Delete", icon: "i-lucide-trash-2", color: "error" },
];
</script>

<template>
  <UNavigationMenu orientation="vertical" :items="menu">
    <template #document-trailing>
      <UDropdownMenu
        :items="actions"
        :content="isMobile ? { side: 'bottom', align: 'end' } : { side: 'right', align: 'start' }"
        :ui="{ content: 'w-24' }"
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
