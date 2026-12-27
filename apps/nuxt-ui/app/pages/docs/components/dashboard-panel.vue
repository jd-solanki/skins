<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import DashboardPanelExample from "~/docs/examples/dashboard/DashboardPanelExample.vue";
const demo1 = { minSize: 22, defaultSize: 35, maxSize: 40, class: "!min-h-96 h-136" };
const demo2 = { resizable: true, minSize: 22, defaultSize: 35, maxSize: 40, class: "!min-h-96" };
const demo3 = { resizable: true, minSize: 22, defaultSize: 35, maxSize: 40, class: "!min-h-96" };
</script>
<template>
  <DocsPage slug="dashboard-panel">
    <DocsSection title="Usage">
      <DocsDemo :props="demo1" frame-class="!p-0 !justify-start" v-slot="{ props }">
        <DashboardPanelExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Resizable">
      <DocsDemo
        theme="dashboardPanel"
        :props="demo2"
        :controls="[{ key: 'resizable', label: 'resizable' }]"
        frame-class="!p-0 !justify-start"
        v-slot="{ props }"
      >
        <UDashboardPanel v-bind="props"
          ><template #body> <Placeholder class="h-96"></Placeholder> </template
        ></UDashboardPanel>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Size">
      <DocsDemo
        theme="dashboardPanel"
        :props="demo3"
        :controls="[
          { key: 'minSize', label: 'minSize' },
          { key: 'defaultSize', label: 'defaultSize' },
          { key: 'maxSize', label: 'maxSize' },
        ]"
        frame-class="!p-0 !justify-start"
        v-slot="{ props }"
      >
        <UDashboardPanel v-bind="props"
          ><template #body> <Placeholder class="h-96"></Placeholder> </template
        ></UDashboardPanel>
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
