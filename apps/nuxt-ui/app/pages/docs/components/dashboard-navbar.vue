<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import DashboardNavbarExample from "~/docs/examples/dashboard/DashboardNavbarExample.vue";
const demo1 = { class: "w-full" };
const demo2 = { title: "Dashboard", class: "w-full" };
const demo3 = { title: "Dashboard", icon: "i-lucide-house", class: "w-full" };
const demo4 = { class: "w-full" };
const demo5 = { class: "w-full" };
</script>
<template>
  <DocsPage slug="dashboard-navbar">
    <DocsSection title="Usage">
      <DocsDemo :props="demo1" frame-class="!px-0 !pt-0" v-slot="{ props }">
        <DashboardNavbarExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Title">
      <DocsDemo
        theme="dashboardNavbar"
        :props="demo2"
        :controls="[{ key: 'title', label: 'title' }]"
        frame-class="!px-0 !pt-0"
        v-slot="{ props }"
      >
        <UDashboardNavbar v-bind="props"></UDashboardNavbar>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Icon">
      <DocsDemo
        theme="dashboardNavbar"
        :props="demo3"
        :controls="[{ key: 'icon', label: 'icon' }]"
        frame-class="!px-0 !pt-0"
        v-slot="{ props }"
      >
        <UDashboardNavbar v-bind="props"></UDashboardNavbar>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Toggle">
      <DocsDemo :props="demo4" frame-class="!p-0" v-slot="{ props }">
        <DocsFrame name="dashboard-navbar-toggle-example" :query="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Toggle Side">
      <DocsDemo :props="demo5" frame-class="!p-0" v-slot="{ props }">
        <DocsFrame name="dashboard-navbar-toggle-side-example" :query="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
