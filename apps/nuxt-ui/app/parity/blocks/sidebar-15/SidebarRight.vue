<script setup lang="ts">
import Calendars from "~/parity/blocks/sidebar-15/Calendars.vue";
import DatePicker from "~/parity/blocks/sidebar-15/DatePicker.vue";
import NavUser from "~/parity/blocks/sidebar-15/NavUser.vue";

const user = { name: "shadcn", email: "m@example.com", avatar: "/avatars/shadcn.jpg" };

const calendars = [
  { name: "My Calendars", items: ["Personal", "Work", "Family"] },
  { name: "Favorites", items: ["Holidays", "Birthdays"] },
  { name: "Other", items: ["Travel", "Reminders", "Deadlines"] },
];
</script>

<template>
  <USidebar
    side="right"
    collapsible="none"
    class="sticky top-0 hidden h-svh border-s lg:flex"
    :ui="{ header: 'h-16 border-b border-sidebar-border' }"
  >
    <template #header>
      <NavUser :user="user" />
    </template>

    <DatePicker />
    <USeparator class="-mx-2" />
    <Calendars :calendars="calendars" />

    <template #footer>
      <UNavigationMenu
        orientation="vertical"
        :items="[{ label: 'New Calendar', icon: 'i-lucide-plus' }]"
      />
    </template>
  </USidebar>
</template>
