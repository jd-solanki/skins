<script setup lang="ts">
import AppSidebar from "~/parity/blocks/dashboard-01/AppSidebar.vue";
import ChartAreaInteractive from "~/parity/blocks/dashboard-01/ChartAreaInteractive.vue";
import DataTable from "~/parity/blocks/dashboard-01/DataTable.vue";
import SectionCards from "~/parity/blocks/dashboard-01/SectionCards.vue";
import SiteHeader from "~/parity/blocks/dashboard-01/SiteHeader.vue";
import data from "~/parity/blocks/dashboard-01/data.json";

const open = ref(true);
</script>

<!-- Nuxt UI has no SidebarProvider and no SidebarInset. The elements around the sidebar carry
     their classes: USidebar sets the same `peer` and data attributes for them. -->
<template>
  <div
    class="group/sidebar-wrapper flex min-h-svh w-full has-data-[variant=inset]:bg-sidebar"
    style="--header-height: calc(var(--spacing) * 12)"
  >
    <AppSidebar v-model:open="open" variant="inset" />
    <main
      class="relative flex w-full flex-1 flex-col bg-background md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:rounded-2xl md:peer-data-[variant=inset]:shadow-sm md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ml-2"
    >
      <SiteHeader @toggle-sidebar="open = !open" />
      <div class="flex flex-1 flex-col">
        <div class="@container/main flex flex-1 flex-col gap-2">
          <div class="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
            <SectionCards />
            <div class="px-4 lg:px-6">
              <ChartAreaInteractive />
            </div>
            <DataTable :data="data" />
          </div>
        </div>
      </div>
    </main>
  </div>
</template>
