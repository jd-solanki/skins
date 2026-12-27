<script setup lang="ts">
import type { DropdownMenuItem } from "@nuxt/ui";

import { useMediaQuery } from "~/parity/examples/drawer/useMediaQuery";

defineProps<{ user: { name: string; email: string; avatar: string } }>();

const isMobile = useMediaQuery("(max-width: 767px)");

const items: DropdownMenuItem[] = [
  { type: "label", slot: "user" as const, class: "p-0 font-normal" },
  { type: "separator" },
  { label: "Account", icon: "i-lucide-circle-user-round" },
  { label: "Billing", icon: "i-lucide-credit-card" },
  { label: "Notifications", icon: "i-lucide-bell" },
  { type: "separator" },
  { label: "Log out", icon: "i-lucide-log-out" },
];
</script>

<template>
  <UDropdownMenu
    :items="items"
    :content="{ side: isMobile ? 'bottom' : 'right', align: 'end' }"
    :ui="{ content: 'min-w-56' }"
  >
    <UButton
      block
      color="neutral"
      variant="ghost"
      trailing-icon="i-lucide-ellipsis-vertical"
      class="aria-expanded:bg-muted"
    >
      <template #leading>
        <UAvatar
          :src="user.avatar"
          :alt="user.name"
          text="CN"
          class="size-8 rounded-lg grayscale"
          :ui="{ fallback: 'rounded-lg' }"
        />
      </template>
      <div class="grid flex-1 text-left text-sm leading-tight">
        <span class="truncate font-medium">{{ user.name }}</span>
        <span class="truncate text-xs text-foreground/70">{{ user.email }}</span>
      </div>
    </UButton>

    <template #user>
      <div class="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
        <UAvatar
          :src="user.avatar"
          :alt="user.name"
          text="CN"
          class="size-8"
          :ui="{ fallback: 'rounded-lg' }"
        />
        <div class="grid flex-1 text-left text-sm leading-tight">
          <span class="truncate font-medium">{{ user.name }}</span>
          <span class="truncate text-xs text-muted-foreground">{{ user.email }}</span>
        </div>
      </div>
    </template>
  </UDropdownMenu>
</template>
