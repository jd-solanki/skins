<script setup lang="ts">
/** Nuxt UI only has a code block for Markdown content, so this is a plain element. */
const { size = "md", failed = false } = defineProps<{ size?: "sm" | "md"; failed?: boolean }>();
</script>

<template>
  <div
    class="w-full min-w-0 overflow-hidden ring-1"
    :class="[
      size === 'sm' ? 'rounded-xl text-xs' : 'rounded-2xl text-sm',
      failed
        ? 'bg-error/5 text-error ring-error/15 dark:bg-error/10 dark:ring-error/20'
        : 'bg-muted text-default ring-foreground/5 dark:ring-foreground/10',
    ]"
  >
    <pre
      class="overflow-auto font-mono leading-relaxed"
      :class="size === 'sm' ? 'max-h-64 p-3 wrap-break-word whitespace-pre-wrap' : 'p-4'"
    ><code class="grid min-h-lh"><slot /></code></pre>
  </div>
</template>
