<script setup lang="ts">
import type { CommandPaletteGroup } from "@nuxt/ui";

defineProps<{ groups: CommandPaletteGroup[] }>();

const open = ref(false);
</script>

<template>
  <div class="flex flex-col gap-4">
    <UButton
      color="neutral"
      variant="outline"
      label="Open Menu"
      class="w-fit"
      @click="open = true"
    />
    <UModal
      v-model:open="open"
      title="Command Palette"
      description="Search for a command to run..."
    >
      <template #content>
        <UCommandPalette :groups="groups" placeholder="Type a command or search...">
          <template #empty>No results found.</template>
        </UCommandPalette>
      </template>
    </UModal>
  </div>
</template>
