<script setup lang="ts">
const toast = useToast();
</script>

<template>
  <div class="flex h-full items-center gap-4">
    <UButton label="Show a toast" @click="toast.add({ title: 'UApp places the toasts' })" />
    <UTooltip text="UApp sets the delay of tooltips">
      <UButton label="Hover for a tooltip" color="neutral" variant="outline" />
    </UTooltip>
  </div>
</template>
