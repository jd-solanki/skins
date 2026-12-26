<script setup lang="ts">
import type { DropdownMenuItem, NavigationMenuItem } from "@nuxt/ui";

const user = { name: "shadcn", email: "m@example.com", avatar: "/avatars/shadcn.jpg" };

const teams = [
  { name: "Acme Inc", logo: "i-lucide-gallery-vertical-end", plan: "Enterprise" },
  { name: "Acme Corp.", logo: "i-lucide-audio-waveform", plan: "Startup" },
  { name: "Evil Corp.", logo: "i-lucide-command", plan: "Free" },
];

const open = ref(true);
const activeTeam = ref(teams[0]!);

const teamItems = computed(
  () =>
    [
      { type: "label" as const, label: "Teams" },
      ...teams.map((team, index) => ({
        label: team.name,
        icon: team.logo,
        slot: "team" as const,
        class: "gap-2 p-2",
        kbds: ["command", String(index + 1)],
        onSelect: () => {
          activeTeam.value = team;
        },
      })),
      { type: "separator" as const },
      {
        label: "Add team",
        icon: "i-lucide-plus",
        slot: "add" as const,
        class: "gap-2 p-2",
        ui: { itemLabel: "font-medium text-muted-foreground" },
      },
    ] satisfies DropdownMenuItem[],
);

/** A link to "#" leads to the open page, which would mark it active. */
const link = { to: "#", active: false };

const platform: NavigationMenuItem[] = [
  { label: "Platform", type: "label" },
  {
    label: "Playground",
    icon: "i-lucide-square-terminal",
    defaultOpen: true,
    children: links("History", "Starred", "Settings"),
  },
  {
    label: "Models",
    icon: "i-lucide-bot",
    children: links("Genesis", "Explorer", "Quantum"),
  },
  {
    label: "Documentation",
    icon: "i-lucide-book-open",
    children: links("Introduction", "Get Started", "Tutorials", "Changelog"),
  },
  {
    label: "Settings",
    icon: "i-lucide-settings-2",
    children: links("General", "Team", "Billing", "Limits"),
  },
];

const projects: NavigationMenuItem[] = [
  { label: "Projects", type: "label" },
  ...[
    { label: "Design Engineering", icon: "i-lucide-frame" },
    { label: "Sales & Marketing", icon: "i-lucide-chart-pie" },
    { label: "Travel", icon: "i-lucide-map" },
  ].map((project) => ({ ...project, ...link, slot: "project" as const })),
  {
    label: "More",
    icon: "i-lucide-ellipsis",
    class: "text-sidebar-foreground/70",
    ui: { linkLeadingIcon: "text-sidebar-foreground/70" },
  },
];

const mutedIcon = { itemLeadingIcon: "text-muted-foreground" };
const projectActions: DropdownMenuItem[] = [
  { label: "View Project", icon: "i-lucide-folder", ui: mutedIcon },
  { label: "Share Project", icon: "i-lucide-forward", ui: mutedIcon },
  { type: "separator" },
  { label: "Delete Project", icon: "i-lucide-trash-2", ui: mutedIcon },
];

const userItems: DropdownMenuItem[] = [
  { type: "label", slot: "user" as const, class: "p-0 font-normal" },
  { type: "separator" },
  { label: "Upgrade to Pro", icon: "i-lucide-sparkles" },
  { type: "separator" },
  { label: "Account", icon: "i-lucide-badge-check" },
  { label: "Billing", icon: "i-lucide-credit-card" },
  { label: "Notifications", icon: "i-lucide-bell" },
  { type: "separator" },
  { label: "Log out", icon: "i-lucide-log-out" },
];

function links(...labels: string[]): NavigationMenuItem[] {
  return labels.map((label) => ({ label, ...link }));
}
</script>

<!-- Nuxt UI has no SidebarProvider and no SidebarInset. The elements around the sidebar carry
     their classes: USidebar sets the same `peer` and data attributes for them. -->
<template>
  <div class="group/sidebar-wrapper flex h-160 w-full overflow-hidden contain-layout">
    <USidebar v-model:open="open" collapsible="icon" rail :ui="{ container: 'h-full' }">
      <template #header>
        <UDropdownMenu
          :items="teamItems"
          :content="{ side: 'right', align: 'start' }"
          :ui="{ content: 'w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg' }"
        >
          <UButton
            block
            color="neutral"
            variant="ghost"
            trailing-icon="i-lucide-chevrons-up-down"
            class="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
          >
            <template #leading>
              <div
                class="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground"
              >
                <UIcon :name="activeTeam.logo" class="size-4" />
              </div>
            </template>
            <div class="grid flex-1 text-left text-sm leading-tight">
              <span class="truncate font-medium">{{ activeTeam.name }}</span>
              <span class="truncate text-xs">{{ activeTeam.plan }}</span>
            </div>
          </UButton>

          <template #team-leading="{ item }">
            <div class="flex size-6 items-center justify-center rounded-md border">
              <UIcon :name="item.icon!" class="size-3.5 shrink-0" />
            </div>
          </template>
          <template #add-leading="{ item }">
            <div class="flex size-6 items-center justify-center rounded-md border bg-transparent">
              <UIcon :name="item.icon!" class="size-4" />
            </div>
          </template>
        </UDropdownMenu>
      </template>

      <template #default="{ state }">
        <UNavigationMenu
          orientation="vertical"
          :collapsed="state === 'collapsed'"
          tooltip
          trailing-icon="i-lucide-chevron-right"
          :items="platform"
          :ui="{ linkTrailingIcon: 'group-data-[state=open]:rotate-90' }"
        />
        <UNavigationMenu
          orientation="vertical"
          class="group-data-[collapsible=icon]/sidebar:hidden"
          :items="projects"
        >
          <template #project-trailing>
            <UDropdownMenu
              :items="projectActions"
              :content="{ side: 'right', align: 'start' }"
              :ui="{ content: 'w-48 rounded-lg' }"
            >
              <UButton
                color="neutral"
                variant="ghost"
                icon="i-lucide-ellipsis"
                aria-label="More"
                class="group-focus-within:opacity-100 group-hover:opacity-100 aria-expanded:opacity-100 md:opacity-0"
                @click.prevent.stop
              />
            </UDropdownMenu>
          </template>
        </UNavigationMenu>
      </template>

      <template #footer>
        <UDropdownMenu
          :items="userItems"
          :content="{ side: 'right', align: 'end' }"
          :ui="{ content: 'w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg' }"
        >
          <UButton
            block
            color="neutral"
            variant="ghost"
            trailing-icon="i-lucide-chevrons-up-down"
            class="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
          >
            <template #leading>
              <UAvatar
                :src="user.avatar"
                :alt="user.name"
                text="CN"
                class="h-8 w-8 rounded-lg"
                :ui="{ fallback: 'rounded-lg' }"
              />
            </template>
            <div class="grid flex-1 text-left text-sm leading-tight">
              <span class="truncate font-medium">{{ user.name }}</span>
              <span class="truncate text-xs">{{ user.email }}</span>
            </div>
          </UButton>

          <template #user>
            <div class="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
              <UAvatar
                :src="user.avatar"
                :alt="user.name"
                text="CN"
                class="h-8 w-8 rounded-lg"
                :ui="{ fallback: 'rounded-lg' }"
              />
              <div class="grid flex-1 text-left text-sm leading-tight">
                <span class="truncate font-medium">{{ user.name }}</span>
                <span class="truncate text-xs">{{ user.email }}</span>
              </div>
            </div>
          </template>
        </UDropdownMenu>
      </template>
    </USidebar>

    <main class="relative flex w-full flex-1 flex-col bg-background">
      <header
        class="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12"
      >
        <div class="flex items-center gap-2 px-4">
          <UButton
            color="neutral"
            variant="ghost"
            size="sm"
            icon="i-lucide-panel-left"
            aria-label="Toggle Sidebar"
            class="-ml-1"
            @click="open = !open"
          />
        </div>
      </header>
    </main>
  </div>
</template>
