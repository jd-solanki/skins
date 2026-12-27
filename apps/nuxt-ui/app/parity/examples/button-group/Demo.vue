<script setup lang="ts">
import type { DropdownMenuItem } from "@nuxt/ui";

const label = ref("personal");

function radio(text: string, value: string): DropdownMenuItem {
  return {
    type: "checkbox",
    label: text,
    checked: label.value === value,
    onUpdateChecked: () => (label.value = value),
  };
}

const items = computed<DropdownMenuItem[][]>(() => [
  [
    { label: "Mark as Read", icon: "i-lucide-mail-check" },
    { label: "Archive", icon: "i-lucide-archive" },
  ],
  [
    { label: "Snooze", icon: "i-lucide-clock" },
    { label: "Add to Calendar", icon: "i-lucide-calendar-plus" },
    { label: "Add to List", icon: "i-lucide-list-filter" },
    {
      label: "Label As...",
      icon: "i-lucide-tag",
      children: [radio("Personal", "personal"), radio("Work", "work"), radio("Other", "other")],
    },
  ],
  [{ label: "Trash", icon: "i-lucide-trash-2", color: "error" }],
]);
</script>

<template>
  <UFieldGroup>
    <UFieldGroup class="hidden sm:flex">
      <UButton color="neutral" variant="outline" icon="i-lucide-arrow-left" aria-label="Go Back" />
    </UFieldGroup>
    <UFieldGroup>
      <UButton color="neutral" variant="outline" label="Archive" />
      <UButton color="neutral" variant="outline" label="Report" />
    </UFieldGroup>
    <UFieldGroup>
      <UButton color="neutral" variant="outline" label="Snooze" />
      <UDropdownMenu :items="items" :content="{ align: 'end' }" :ui="{ content: 'w-40' }">
        <UButton
          color="neutral"
          variant="outline"
          icon="i-lucide-ellipsis"
          aria-label="More Options"
        />
      </UDropdownMenu>
    </UFieldGroup>
  </UFieldGroup>
</template>
