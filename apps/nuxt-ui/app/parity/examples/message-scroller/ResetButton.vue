<script setup lang="ts">
defineProps<{ label: string; disabled?: boolean }>();
defineEmits<{ click: [] }>();
</script>

<template>
  <UTooltip text="Reset">
    <UButton
      color="neutral"
      variant="outline"
      icon="i-lucide-rotate-cw"
      :aria-label="label"
      :disabled="disabled"
      @click="$emit('click')"
    />
  </UTooltip>
</template>
