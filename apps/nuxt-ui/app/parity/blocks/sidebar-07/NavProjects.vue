<script setup lang="ts">
import type { DropdownMenuItem, NavigationMenuItem } from "@nuxt/ui";

const { projects } = defineProps<{ projects: { label: string; icon: string }[] }>();

const items = computed<NavigationMenuItem[]>(() => [
  { label: "Projects", type: "label" },
  // A link to "#" leads to the open page, which would mark it active.
  ...projects.map((project) => ({ ...project, to: "#", active: false, slot: "project" as const })),
  {
    label: "More",
    icon: "i-lucide-ellipsis",
    class: "text-sidebar-foreground/70",
    ui: { linkLeadingIcon: "text-sidebar-foreground/70" },
  },
]);

const actions: DropdownMenuItem[] = [
  { label: "View Project", icon: "i-lucide-folder" },
  { label: "Share Project", icon: "i-lucide-arrow-right" },
  { type: "separator" },
  { label: "Delete Project", icon: "i-lucide-trash-2", color: "error" },
];
</script>

<template>
  <UNavigationMenu
    orientation="vertical"
    class="group-data-[collapsible=icon]/sidebar:hidden"
    :items="items"
  >
    <template #project-trailing>
      <UDropdownMenu
        :items="actions"
        :content="{ side: 'right', align: 'start' }"
        :ui="{ content: 'w-fit' }"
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
