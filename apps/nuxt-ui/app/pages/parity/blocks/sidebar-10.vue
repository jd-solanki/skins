<script setup lang="ts">
import type { BreadcrumbItem } from "@nuxt/ui";

import AppSidebar from "~/parity/blocks/sidebar-10/AppSidebar.vue";
import NavActions from "~/parity/blocks/sidebar-10/NavActions.vue";

const open = ref(true);

// shadcn/ui's SidebarProvider brings this shortcut along.
defineShortcuts({ meta_b: () => (open.value = !open.value) });

const breadcrumb: BreadcrumbItem[] = [
  {
    label: "Project Management & Task Tracking",
    ui: { linkLabel: "line-clamp-1 whitespace-normal" },
  },
];
</script>

<template>
  <div class="group/sidebar-wrapper flex min-h-svh w-full has-data-[variant=inset]:bg-sidebar">
    <AppSidebar v-model:open="open" />
    <main class="relative flex w-full flex-1 flex-col bg-background">
      <header class="flex h-14 shrink-0 items-center gap-2">
        <div class="flex flex-1 items-center gap-2 px-3">
          <UButton
            color="neutral"
            variant="ghost"
            size="sm"
            icon="i-lucide-panel-left"
            aria-label="Toggle Sidebar"
            @click="open = !open"
          />
          <USeparator orientation="vertical" class="mr-2 h-4 self-auto" />
          <UBreadcrumb :items="breadcrumb" />
        </div>
        <div class="ml-auto px-3">
          <NavActions />
        </div>
      </header>
      <div class="flex flex-1 flex-col gap-4 px-4 py-10">
        <div class="mx-auto h-24 w-full max-w-3xl rounded-xl bg-muted/50" />
        <div class="mx-auto h-full w-full max-w-3xl rounded-xl bg-muted/50" />
      </div>
    </main>
  </div>
</template>
