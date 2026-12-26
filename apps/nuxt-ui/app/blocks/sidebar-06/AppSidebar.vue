<script setup lang="ts">
import NavMain from "./NavMain.vue";
import SidebarOptInForm from "./SidebarOptInForm.vue";

const open = defineModel<boolean>("open", { default: true });

const navMain = [
  { title: "Getting Started", pages: ["Installation", "Project Structure"] },
  {
    title: "Build Your Application",
    pages: [
      "Routing",
      "Data Fetching",
      "Rendering",
      "Caching",
      "Styling",
      "Optimizing",
      "Configuring",
      "Testing",
      "Authentication",
      "Deploying",
      "Upgrading",
      "Examples",
    ],
  },
  {
    title: "API Reference",
    pages: [
      "Components",
      "File Conventions",
      "Functions",
      "next.config.js Options",
      "CLI",
      "Edge Runtime",
    ],
  },
  {
    title: "Architecture",
    pages: ["Accessibility", "Fast Refresh", "Next.js Compiler", "Supported Browsers", "Turbopack"],
  },
];
</script>

<template>
  <USidebar v-model:open="open" rail>
    <template #header>
      <UButton to="#" block color="neutral" variant="ghost">
        <template #leading>
          <div
            class="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground"
          >
            <UIcon name="i-lucide-gallery-vertical-end" class="size-4" />
          </div>
        </template>
        <div class="flex flex-col gap-0.5 leading-none">
          <span class="font-medium">Documentation</span>
          <span>v1.0.0</span>
        </div>
      </UButton>
    </template>

    <NavMain :items="navMain" />

    <template #footer>
      <div class="p-1">
        <SidebarOptInForm />
      </div>
    </template>
  </USidebar>
</template>
