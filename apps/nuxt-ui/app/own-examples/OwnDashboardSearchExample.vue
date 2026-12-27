<script setup lang="ts">
const groups = [
  {
    id: "links",
    label: "Go to",
    items: [
      { label: "Home", icon: "i-lucide-house" },
      { label: "Inbox", icon: "i-lucide-inbox" },
      { label: "Settings", icon: "i-lucide-settings" },
    ],
  },
];
</script>

<template>
  <UDashboardGroup>
    <UDashboardPanel>
      <template #body>
        <UDashboardSearchButton class="max-w-xs" />
        <UDashboardSearch :groups="groups" />
      </template>
    </UDashboardPanel>
  </UDashboardGroup>
</template>
