<script setup lang="ts">
import type { DropdownMenuItem } from "@nuxt/ui";

defineProps<{ user: { name: string; email: string; avatar: string } }>();

const items = [
  { type: "label", slot: "user" as const, class: "p-0 font-normal" },
  { type: "separator" },
  { label: "Upgrade to Pro", icon: "i-lucide-sparkles" },
  { type: "separator" },
  { label: "Account", icon: "i-lucide-badge-check" },
  { label: "Billing", icon: "i-lucide-credit-card" },
  { label: "Notifications", icon: "i-lucide-bell" },
  { type: "separator" },
  { label: "Log out", icon: "i-lucide-log-out" },
] satisfies DropdownMenuItem[];
</script>

<template>
  <UDropdownMenu
    :items="items"
    :content="{ side: 'right', align: 'end' }"
    :ui="{ content: 'min-w-56 rounded-lg' }"
  >
    <UButton
      block
      color="neutral"
      variant="ghost"
      trailing-icon="i-lucide-chevrons-up-down"
      class="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground md:h-8! md:p-0!"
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
