<script setup lang="ts">
/**
 * Nuxt UI's ChatTool only opens its own content. A row that is a link, or that opens a dialog, is
 * a Link with the same parts. Without an `href` it is a button.
 */
const { chevron = "i-lucide-chevron-right" } = defineProps<{
  icon: string;
  title: string;
  suffix?: string;
  href?: string;
  external?: boolean;
  chevron?: string;
}>();
</script>

<template>
  <ULink
    :href="href"
    :active="false"
    :target="external ? '_blank' : undefined"
    class="flex w-fit max-w-full min-w-0"
  >
    <span class="flex w-fit max-w-full min-w-0 items-center gap-2 text-sm">
      <UIcon :name="icon" class="size-4 shrink-0" />
      <span class="min-w-0 truncate">
        {{ title }}<span v-if="external" class="sr-only"> (opens in a new tab)</span>
      </span>
      <span v-if="suffix" class="shrink-0 font-mono text-muted/70 tabular-nums">{{ suffix }}</span>
      <UIcon :name="chevron" class="-ml-1 size-4 shrink-0" />
    </span>
  </ULink>
</template>
