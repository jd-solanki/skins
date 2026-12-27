<script setup lang="ts">
import NavMain from "./NavMain.vue";
import NavProjects from "./NavProjects.vue";
import NavUser from "./NavUser.vue";
import TeamSwitcher from "./TeamSwitcher.vue";

const open = defineModel<boolean>("open", { default: true });

const user = { name: "shadcn", email: "m@example.com", avatar: "/avatars/shadcn.jpg" };

const teams = [
  { name: "Acme Inc", logo: "i-lucide-gallery-vertical-end", plan: "Enterprise" },
  { name: "Acme Corp.", logo: "i-lucide-audio-lines", plan: "Startup" },
  { name: "Evil Corp.", logo: "i-lucide-terminal", plan: "Free" },
];

const navMain = [
  {
    label: "Playground",
    icon: "i-lucide-square-terminal",
    defaultOpen: true,
    pages: ["History", "Starred", "Settings"],
  },
  { label: "Models", icon: "i-lucide-bot", pages: ["Genesis", "Explorer", "Quantum"] },
  {
    label: "Documentation",
    icon: "i-lucide-book-open",
    pages: ["Introduction", "Get Started", "Tutorials", "Changelog"],
  },
  {
    label: "Settings",
    icon: "i-lucide-settings-2",
    pages: ["General", "Team", "Billing", "Limits"],
  },
];

const projects = [
  { label: "Design Engineering", icon: "i-lucide-frame" },
  { label: "Sales & Marketing", icon: "i-lucide-chart-pie" },
  { label: "Travel", icon: "i-lucide-map" },
];
</script>

<template>
  <USidebar v-model:open="open" collapsible="icon" rail>
    <template #header>
      <TeamSwitcher :teams="teams" />
    </template>

    <template #default="{ state }">
      <NavMain :items="navMain" :collapsed="state === 'collapsed'" />
      <NavProjects :projects="projects" />
    </template>

    <template #footer>
      <NavUser :user="user" />
    </template>
  </USidebar>
</template>
