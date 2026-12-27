<script setup lang="ts">
import type { DropdownMenuItem } from "@nuxt/ui";

const items: DropdownMenuItem[][] = [
  [
    { label: "Mute Conversation", icon: "i-lucide-volume-off" },
    { label: "Mark as Read", icon: "i-lucide-check" },
    { label: "Report Conversation", icon: "i-lucide-triangle-alert" },
    { label: "Block User", icon: "i-lucide-user-round-x" },
    { label: "Share Conversation", icon: "i-lucide-share" },
    { label: "Copy Conversation", icon: "i-lucide-copy" },
  ],
  [{ label: "Delete Conversation", icon: "i-lucide-trash", color: "error" }],
];
</script>

<template>
  <UFieldGroup>
    <UButton color="neutral" variant="outline" label="Follow" />
    <UDropdownMenu :items="items" :content="{ align: 'end' }" :ui="{ content: 'w-44' }">
      <UButton color="neutral" variant="outline" class="pl-2!">
        <UIcon name="i-lucide-chevron-down" class="size-4" />
      </UButton>
    </UDropdownMenu>
  </UFieldGroup>
</template>
