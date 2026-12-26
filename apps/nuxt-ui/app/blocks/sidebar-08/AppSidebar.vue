<script setup lang="ts">
import NavMain from "./NavMain.vue";
import NavProjects from "./NavProjects.vue";
import NavSecondary from "./NavSecondary.vue";
import NavUser from "./NavUser.vue";

const open = defineModel<boolean>("open", { default: true });

const user = { name: "shadcn", email: "m@example.com", avatar: "/avatars/shadcn.jpg" };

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

const navSecondary = [
  { label: "Support", icon: "i-lucide-life-buoy" },
  { label: "Feedback", icon: "i-lucide-send" },
];
</script>

<template>
  <USidebar v-model:open="open" variant="inset">
    <template #header>
      <UButton to="#" block color="neutral" variant="ghost">
        <template #leading>
          <div
            class="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground"
          >
            <UIcon name="i-lucide-terminal" class="size-4" />
          </div>
        </template>
        <div class="grid flex-1 text-left text-sm leading-tight">
          <span class="truncate font-medium">Acme Inc</span>
          <span class="truncate text-xs">Enterprise</span>
        </div>
      </UButton>
    </template>

    <NavMain :items="navMain" />
    <NavProjects :projects="projects" />
    <NavSecondary :items="navSecondary" class="mt-auto" />

    <template #footer>
      <NavUser :user="user" />
    </template>
  </USidebar>
</template>
