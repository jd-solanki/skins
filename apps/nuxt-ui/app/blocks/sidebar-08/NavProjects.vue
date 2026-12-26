<script setup lang="ts">
import type { DropdownMenuItem, NavigationMenuItem } from "@nuxt/ui";

const { projects } = defineProps<{ projects: { label: string; icon: string }[] }>();

const items = computed<NavigationMenuItem[]>(() => [
  { label: "Projects", type: "label" },
  // A link to "#" leads to the open page, which would mark it active.
  ...projects.map((project) => ({ ...project, to: "#", active: false, slot: "project" as const })),
  { label: "More", icon: "i-lucide-ellipsis" },
]);

const mutedIcon = { itemLeadingIcon: "text-muted-foreground" };
const actions: DropdownMenuItem[] = [
  { label: "View Project", icon: "i-lucide-folder", ui: mutedIcon },
  { label: "Share Project", icon: "i-lucide-share", ui: mutedIcon },
  { type: "separator" },
  { label: "Delete Project", icon: "i-lucide-trash-2", ui: mutedIcon },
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
        :ui="{ content: 'w-48' }"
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
