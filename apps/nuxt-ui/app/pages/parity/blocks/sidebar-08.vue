<script setup lang="ts">
import type { BreadcrumbItem } from "@nuxt/ui";

import AppSidebar from "~/parity/blocks/sidebar-08/AppSidebar.vue";

const open = ref(true);

// shadcn/ui's SidebarProvider brings this shortcut along.
defineShortcuts({ meta_b: () => (open.value = !open.value) });

const breadcrumb: BreadcrumbItem[] = [
  {
    label: "Build Your Application",
    to: "#",
    ui: { item: "hidden md:block", separator: "hidden md:flex" },
  },
  { label: "Data Fetching" },
];
</script>

<template>
  <div class="group/sidebar-wrapper flex min-h-svh w-full has-data-[variant=inset]:bg-sidebar">
    <AppSidebar v-model:open="open" />
    <main
      class="relative flex w-full flex-1 flex-col bg-background md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:rounded-2xl md:peer-data-[variant=inset]:shadow-sm md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ml-2"
    >
      <header class="flex h-16 shrink-0 items-center gap-2">
        <div class="flex items-center gap-2 px-4">
          <UButton
            color="neutral"
            variant="ghost"
            size="sm"
            icon="i-lucide-panel-left"
            aria-label="Toggle Sidebar"
            class="-ml-1"
            @click="open = !open"
          />
          <USeparator orientation="vertical" class="mr-2 h-4 self-auto" />
          <UBreadcrumb :items="breadcrumb" />
        </div>
      </header>
      <div class="flex flex-1 flex-col gap-4 p-4 pt-0">
        <div class="grid auto-rows-min gap-4 md:grid-cols-3">
          <div class="aspect-video rounded-xl bg-muted/50" />
          <div class="aspect-video rounded-xl bg-muted/50" />
          <div class="aspect-video rounded-xl bg-muted/50" />
        </div>
        <div class="min-h-screen flex-1 rounded-xl bg-muted/50 md:min-h-min" />
      </div>
    </main>
  </div>
</template>
