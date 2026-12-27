<script setup lang="ts">
/** The card around every transcript. Nuxt UI's Card has no place for an action in its header. */
const { headerGap = "gap-1" } = defineProps<{
  title: string;
  description: string;
  headerGap?: "gap-1" | "gap-1.5";
  footerClass?: string;
}>();
</script>

<template>
  <UCard
    class="mx-auto flex h-140 w-full max-w-sm flex-col gap-0"
    :title="title"
    :description="description"
    :ui="{
      header: [headerGap, 'border-b'],
      body: 'min-h-0 flex-1 overflow-hidden p-0 sm:p-0',
      footer: footerClass,
    }"
  >
    <template v-if="$slots.action" #header>
      <div class="flex items-start" :class="headerGap">
        <div class="flex flex-1 flex-col" :class="headerGap">
          <div class="text-base font-medium">{{ title }}</div>
          <div class="text-sm text-muted">{{ description }}</div>
        </div>
        <slot name="action" />
      </div>
    </template>
    <slot />
    <template v-if="$slots.footer" #footer><slot name="footer" /></template>
  </UCard>
</template>
