<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import DashboardSidebarCollapsedExample from "~/docs/examples/dashboard/DashboardSidebarCollapsedExample.vue";
import DashboardSidebarExample from "~/docs/examples/dashboard/DashboardSidebarExample.vue";
const demo1 = { minSize: 22, defaultSize: 35, maxSize: 40, class: "!min-h-96 h-136" };
const demo2 = { resizable: true, minSize: 22, defaultSize: 35, maxSize: 40, class: "!min-h-96" };
const demo3 = {
  resizable: true,
  collapsible: true,
  minSize: 22,
  defaultSize: 35,
  maxSize: 40,
  class: "!min-h-96",
};
const demo4 = {
  resizable: true,
  collapsible: true,
  minSize: 22,
  defaultSize: 35,
  maxSize: 40,
  collapsedSize: 0,
  class: "!min-h-96",
};
const demo5 = {
  side: "right",
  resizable: true,
  collapsible: true,
  minSize: 22,
  defaultSize: 35,
  maxSize: 40,
  class: "!min-h-96",
};
const demo6 = { class: "w-full", mode: "drawer" };
const demo7 = { class: "w-full" };
const demo8 = { class: "w-full" };
const demo9 = { minSize: 22, defaultSize: 35, maxSize: 40, class: "!min-h-96 h-136" };
</script>
<template>
  <DocsPage slug="dashboard-sidebar">
    <DocsSection title="Usage">
      <DocsDemo :props="demo1" frame-class="!p-0 !justify-start" v-slot="{ props }">
        <DashboardSidebarExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Resizable">
      <DocsDemo
        theme="dashboardSidebar"
        :props="demo2"
        :controls="[{ key: 'resizable', label: 'resizable' }]"
        frame-class="!p-0 !justify-start"
        v-slot="{ props }"
      >
        <UDashboardSidebar v-bind="props"
          ><Placeholder class="h-96"></Placeholder
        ></UDashboardSidebar>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Collapsible">
      <DocsDemo
        theme="dashboardSidebar"
        :props="demo3"
        :controls="[{ key: 'collapsible', label: 'collapsible' }]"
        frame-class="!p-0 !justify-start"
        v-slot="{ props }"
      >
        <UDashboardSidebar v-bind="props"
          ><Placeholder class="h-96"></Placeholder
        ></UDashboardSidebar>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Size">
      <DocsDemo
        theme="dashboardSidebar"
        :props="demo4"
        :controls="[
          { key: 'minSize', label: 'minSize' },
          { key: 'defaultSize', label: 'defaultSize' },
          { key: 'maxSize', label: 'maxSize' },
          { key: 'collapsedSize', label: 'collapsedSize' },
        ]"
        frame-class="!p-0 !justify-start"
        v-slot="{ props }"
      >
        <UDashboardSidebar v-bind="props"
          ><Placeholder class="h-96"></Placeholder
        ></UDashboardSidebar>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Side">
      <DocsDemo
        theme="dashboardSidebar"
        :props="demo5"
        :controls="[{ key: 'side', label: 'side' }]"
        frame-class="!p-0 !justify-end"
        v-slot="{ props }"
      >
        <UDashboardSidebar v-bind="props"
          ><Placeholder class="h-96"></Placeholder
        ></UDashboardSidebar>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Mode">
      <DocsDemo
        :props="demo6"
        :controls="[{ key: 'mode', label: 'mode', items: ['modal', 'slideover', 'drawer'] }]"
        frame-class="!p-0"
        v-slot="{ props }"
      >
        <DocsFrame name="dashboard-sidebar-mode-example" :query="props" style="height: 500px" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Toggle">
      <DocsDemo :props="demo7" frame-class="!p-0" v-slot="{ props }">
        <DocsFrame name="dashboard-sidebar-toggle-example" :query="props" style="height: 500px" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Toggle Side">
      <DocsDemo :props="demo8" frame-class="!p-0" v-slot="{ props }">
        <DocsFrame
          name="dashboard-sidebar-toggle-side-example"
          :query="props"
          style="height: 500px"
        />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Control open state">
      <DocsDemo frame-class="!p-0" v-slot="{ props }">
        <DocsFrame name="dashboard-sidebar-open-example" :query="props" style="height: 500px" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Control collapsed state">
      <DocsDemo :props="demo9" frame-class="!p-0 !justify-start" v-slot="{ props }">
        <DashboardSidebarCollapsedExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
