<script setup lang="ts">
const items = [
  { label: "Home", icon: "i-lucide-house", active: true },
  { label: "Inbox", icon: "i-lucide-inbox", badge: "4" },
  { label: "Settings", icon: "i-lucide-settings" },
];
</script>

<template>
  <UDashboardGroup>
    <UDashboardSidebar collapsible resizable>
      <template #default="{ collapsed }">
        <UNavigationMenu :collapsed="collapsed" :items="items" orientation="vertical" />
      </template>
    </UDashboardSidebar>
    <UDashboardPanel>
      <template #header>
        <UDashboardNavbar title="Home">
          <template #leading><UDashboardSidebarCollapse /></template>
        </UDashboardNavbar>
      </template>
      <template #body><Placeholder class="h-full" /></template>
    </UDashboardPanel>
  </UDashboardGroup>
</template>
