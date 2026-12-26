<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui";

const groups: NavigationMenuItem[][] = [
  [
    { label: "Customize Page", icon: "i-lucide-settings-2" },
    { label: "Turn into wiki", icon: "i-lucide-file-text" },
  ],
  [
    { label: "Copy Link", icon: "i-lucide-link" },
    { label: "Duplicate", icon: "i-lucide-copy" },
    { label: "Move to", icon: "i-lucide-corner-up-right" },
    { label: "Move to Trash", icon: "i-lucide-trash-2" },
  ],
  [
    { label: "Undo", icon: "i-lucide-corner-up-left" },
    { label: "View analytics", icon: "i-lucide-chart-line" },
    { label: "Version History", icon: "i-lucide-gallery-vertical-end" },
    { label: "Show delete pages", icon: "i-lucide-trash" },
    { label: "Notifications", icon: "i-lucide-bell" },
  ],
  [
    { label: "Import", icon: "i-lucide-arrow-up" },
    { label: "Export", icon: "i-lucide-arrow-down" },
  ],
];

const open = ref(false);
onMounted(() => {
  open.value = true;
});
</script>

<template>
  <div class="flex items-center gap-2 text-sm">
    <div class="hidden font-medium text-muted-foreground md:inline-block">Edit Oct 08</div>
    <UButton
      color="neutral"
      variant="ghost"
      icon="i-lucide-star"
      aria-label="Add to Favorites"
      class="h-7 w-7"
    />
    <UPopover
      v-model:open="open"
      :content="{ align: 'end' }"
      :ui="{ content: 'w-56 overflow-hidden rounded-lg p-0' }"
    >
      <UButton
        color="neutral"
        variant="ghost"
        icon="i-lucide-ellipsis"
        aria-label="Page actions"
        class="h-7 w-7 data-[state=open]:bg-accent"
      />
      <template #content>
        <USidebar
          collapsible="none"
          class="w-full"
          :ui="{ inner: 'bg-transparent', body: 'gap-2 p-0' }"
        >
          <div v-for="(items, index) in groups" :key="index" class="border-b p-2 last:border-none">
            <UNavigationMenu orientation="vertical" :items="items" />
          </div>
        </USidebar>
      </template>
    </UPopover>
  </div>
</template>
