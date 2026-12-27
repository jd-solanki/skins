<script setup lang="ts">
import type { BreadcrumbItem } from "@nuxt/ui";

import AppSidebar from "~/parity/blocks/sidebar-12/AppSidebar.vue";

const open = ref(true);

const breadcrumb: BreadcrumbItem[] = [{ label: "October 2024" }];
</script>

<template>
  <div class="group/sidebar-wrapper flex min-h-svh w-full">
    <AppSidebar v-model:open="open" />
    <main class="relative flex w-full flex-1 flex-col bg-background">
      <header
        class="sticky top-0 flex h-16 shrink-0 items-center gap-2 border-b bg-background px-4"
      >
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
      </header>
      <div class="flex flex-1 flex-col gap-4 p-4">
        <div class="grid auto-rows-min gap-4 md:grid-cols-5">
          <div v-for="index in 20" :key="index" class="aspect-square rounded-xl bg-muted/50" />
        </div>
      </div>
    </main>
  </div>
</template>
