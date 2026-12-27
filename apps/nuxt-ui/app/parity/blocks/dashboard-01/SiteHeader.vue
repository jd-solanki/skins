<script setup lang="ts">
defineEmits<{ toggleSidebar: [] }>();
</script>

<template>
  <header
    class="flex h-(--header-height) shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)"
  >
    <div class="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
      <UButton
        color="neutral"
        variant="ghost"
        size="sm"
        icon="i-lucide-panel-left"
        aria-label="Toggle Sidebar"
        class="-ml-1"
        @click="$emit('toggleSidebar')"
      />
      <USeparator orientation="vertical" class="mx-2 h-4 self-auto" />
      <h1 class="text-base font-medium">Documents</h1>
    </div>
  </header>
</template>
