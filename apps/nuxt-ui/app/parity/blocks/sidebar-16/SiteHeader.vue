<script setup lang="ts">
import type { BreadcrumbItem } from "@nuxt/ui";

import SearchForm from "~/parity/blocks/sidebar-16/SearchForm.vue";

const emit = defineEmits<{ toggleSidebar: [] }>();

const breadcrumb: BreadcrumbItem[] = [
  { label: "Build Your Application", to: "#" },
  { label: "Data Fetching" },
];
</script>

<template>
  <header class="sticky top-0 z-50 flex w-full items-center border-b bg-background">
    <div class="flex h-(--header-height) w-full items-center gap-2 px-4">
      <UButton
        color="neutral"
        variant="ghost"
        icon="i-lucide-panel-left"
        aria-label="Toggle Sidebar"
        @click="emit('toggleSidebar')"
      />
      <USeparator orientation="vertical" class="mr-2 h-4 self-auto" />
      <UBreadcrumb class="hidden sm:block" :items="breadcrumb" />
      <SearchForm class="w-full sm:ml-auto sm:w-auto" />
    </div>
  </header>
</template>
