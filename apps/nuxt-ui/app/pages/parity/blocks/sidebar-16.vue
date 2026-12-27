<script setup lang="ts">
import AppSidebar from "~/parity/blocks/sidebar-16/AppSidebar.vue";
import SiteHeader from "~/parity/blocks/sidebar-16/SiteHeader.vue";

const open = ref(true);
</script>

<template>
  <div class="[--header-height:calc(--spacing(14))]">
    <div class="group/sidebar-wrapper flex min-h-svh w-full flex-col">
      <SiteHeader @toggle-sidebar="open = !open" />
      <div class="flex flex-1">
        <AppSidebar v-model:open="open" />
        <main class="relative flex w-full flex-1 flex-col bg-background">
          <div class="flex flex-1 flex-col gap-4 p-4">
            <div class="grid auto-rows-min gap-4 md:grid-cols-3">
              <div class="aspect-video rounded-xl bg-muted/50" />
              <div class="aspect-video rounded-xl bg-muted/50" />
              <div class="aspect-video rounded-xl bg-muted/50" />
            </div>
            <div class="min-h-screen flex-1 rounded-xl bg-muted/50 md:min-h-min" />
          </div>
        </main>
      </div>
    </div>
  </div>
</template>
