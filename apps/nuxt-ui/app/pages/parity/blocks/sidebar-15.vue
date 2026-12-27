<script setup lang="ts">
import SidebarLeft from "~/parity/blocks/sidebar-15/SidebarLeft.vue";
import SidebarRight from "~/parity/blocks/sidebar-15/SidebarRight.vue";

const open = ref(true);
</script>

<template>
  <div class="group/sidebar-wrapper flex min-h-svh w-full">
    <SidebarLeft v-model:open="open" />
    <main class="relative flex w-full flex-1 flex-col bg-background">
      <header class="sticky top-0 flex h-14 shrink-0 items-center gap-2 bg-background">
        <div class="flex flex-1 items-center gap-2 px-3">
          <UButton
            color="neutral"
            variant="ghost"
            size="sm"
            icon="i-lucide-panel-left"
            aria-label="Toggle Sidebar"
            @click="open = !open"
          />
          <USeparator orientation="vertical" class="mr-2 h-4" />
          <UBreadcrumb :items="[{ label: 'Project Management & Task Tracking' }]" />
        </div>
      </header>
      <div class="flex flex-1 flex-col gap-4 p-4">
        <div class="mx-auto h-24 w-full max-w-3xl rounded-xl bg-muted/50" />
        <div class="mx-auto h-[100vh] w-full max-w-3xl rounded-xl bg-muted/50" />
      </div>
    </main>
    <SidebarRight />
  </div>
</template>
