<script setup lang="ts">
import type { DropdownMenuItem } from "@nuxt/ui";

defineProps<{ items: { title: string; pages: string[] }[] }>();

/** A link to "#" leads to the open page, which would mark it active. */
const links = (pages: string[]): DropdownMenuItem[] =>
  pages.map((label) => ({ label, to: "#", active: false }));
</script>

<template>
  <ul class="flex w-full min-w-0 flex-col gap-0.5">
    <li v-for="{ title, pages } in items" :key="title">
      <UDropdownMenu
        :items="links(pages)"
        :content="{ side: 'right', align: 'start' }"
        :ui="{ content: 'min-w-56 rounded-lg' }"
      >
        <UButton
          block
          color="neutral"
          variant="ghost"
          trailing-icon="i-lucide-ellipsis"
          class="aria-expanded:bg-muted"
        >
          {{ title }}
        </UButton>
      </UDropdownMenu>
    </li>
  </ul>
</template>
