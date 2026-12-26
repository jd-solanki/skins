<script setup lang="ts">
/**
 * Nuxt UI's ChatMessage has no reactions. This sits on the edge of its box, from inside the
 * `content` slot. The odd pixel is the border of that box.
 */
const { side = "bottom", align = "end" } = defineProps<{
  side?: "top" | "bottom";
  align?: "start" | "end";
}>();
</script>

<template>
  <div
    data-reactions
    class="absolute z-10 flex w-fit items-center justify-center gap-1 rounded-full bg-muted px-1.5 py-0.5 text-sm text-default ring-3 ring-card has-[button]:p-0"
    :class="[
      side === 'top' ? '-top-px -translate-y-3/4' : '-bottom-px translate-y-3/4',
      align === 'start' ? 'left-[11px]' : 'right-[11px]',
    ]"
  >
    <slot />
  </div>
</template>
