<script setup lang="ts">
import type { DropdownMenuItem } from "@nuxt/ui";

const props = defineProps<{ versions: string[]; defaultVersion: string }>();

const selectedVersion = ref(props.defaultVersion);

const items = computed(() =>
  props.versions.map((version) => ({
    label: `v${version}`,
    version,
    onSelect: () => {
      selectedVersion.value = version;
    },
  })),
) satisfies Ref<DropdownMenuItem[]>;
</script>

<template>
  <UDropdownMenu :items="items" :content="{ align: 'start' }">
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
          <UIcon name="i-lucide-gallery-vertical-end" class="size-4" />
        </div>
      </template>
      <div class="flex flex-col gap-0.5 leading-none">
        <span class="font-medium">Documentation</span>
        <span>v{{ selectedVersion }}</span>
      </div>
    </UButton>

    <template #item-trailing="{ item }">
      <UIcon v-if="item.version === selectedVersion" name="i-lucide-check" class="size-4" />
    </template>
  </UDropdownMenu>
</template>
