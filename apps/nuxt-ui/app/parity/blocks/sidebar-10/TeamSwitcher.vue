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
    :content="{ side: 'bottom', align: 'start' }"
    :ui="{ content: 'w-64 rounded-lg' }"
  >
    <UButton
      color="neutral"
      variant="ghost"
      trailing-icon="i-lucide-chevron-down"
      class="w-fit px-1.5"
      :ui="{ trailingIcon: 'opacity-50' }"
    >
      <template #leading>
        <div
          class="flex aspect-square size-5 items-center justify-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground"
        >
          <UIcon :name="activeTeam.logo" class="size-4" />
        </div>
      </template>
      <span class="truncate font-medium">{{ activeTeam.name }}</span>
    </UButton>

    <template #team-leading="{ item }">
      <div class="flex size-6 items-center justify-center rounded-xs border">
        <UIcon :name="item.icon!" class="size-4" />
      </div>
    </template>
    <template #add-leading="{ item }">
      <div class="flex size-6 items-center justify-center rounded-md border bg-background">
        <UIcon :name="item.icon!" class="size-4" />
      </div>
    </template>
  </UDropdownMenu>
</template>
