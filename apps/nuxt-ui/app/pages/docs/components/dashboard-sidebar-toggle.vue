<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
const demo1 = { class: "lg:flex" };
const demo2 = { variant: "subtle", class: "lg:flex" };
</script>
<template>
  <DocsPage slug="dashboard-sidebar-toggle">
    <DocsSection title="Usage">
      <DocsDemo theme="dashboardSidebarToggle" :props="demo1" v-slot="{ props }">
        <UDashboardSidebarToggle v-bind="props"></UDashboardSidebarToggle>
      </DocsDemo>
      <DocsDemo theme="dashboardSidebarToggle" :props="demo2" v-slot="{ props }">
        <UDashboardSidebarToggle v-bind="props"></UDashboardSidebarToggle>
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
