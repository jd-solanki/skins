<script setup lang="ts">
import type { DropdownMenuItem } from "@nuxt/ui";

const { teams } = defineProps<{ teams: { name: string; logo: string; plan: string }[] }>();

const activeTeam = ref(teams[0]!);

const items = computed(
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
</script>

<template>
  <UDropdownMenu
    :items="items"
    :content="{ side: 'right', align: 'start' }"
    :ui="{ content: 'w-fit' }"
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
        <UIcon :name="item.icon!" class="size-4" />
      </div>
    </template>
    <template #add-leading="{ item }">
      <div class="flex size-6 items-center justify-center rounded-md border bg-transparent">
        <UIcon :name="item.icon!" class="size-4" />
      </div>
    </template>
  </UDropdownMenu>
</template>
