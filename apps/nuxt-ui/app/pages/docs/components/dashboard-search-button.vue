<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
const demo1 = { variant: "subtle" };
const demo2 = { collapsed: true };
const demo3 = { collapsed: false, kbds: ["alt", "O"] };
</script>
<template>
  <DocsPage slug="dashboard-search-button">
    <DocsSection title="Usage">
      <DocsDemo theme="dashboardSearchButton" v-slot="{ props }">
        <UDashboardSearchButton v-bind="props"></UDashboardSearchButton>
      </DocsDemo>
      <DocsDemo theme="dashboardSearchButton" :props="demo1" v-slot="{ props }">
        <UDashboardSearchButton v-bind="props"></UDashboardSearchButton>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Collapsed">
      <DocsDemo
        theme="dashboardSearchButton"
        :props="demo2"
        :controls="[{ key: 'collapsed', label: 'collapsed' }]"
        v-slot="{ props }"
      >
        <UDashboardSearchButton v-bind="props"></UDashboardSearchButton>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Kbds">
      <DocsDemo
        theme="dashboardSearchButton"
        :props="demo3"
        :controls="[{ key: 'collapsed', label: 'collapsed' }]"
        v-slot="{ props }"
      >
        <UDashboardSearchButton v-bind="props"></UDashboardSearchButton>
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
