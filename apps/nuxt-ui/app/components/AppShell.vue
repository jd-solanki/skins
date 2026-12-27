<script setup lang="ts">
const isolated = useIsolatedExample();
const route = useRoute();
const isSidebarOpen = ref(true);

// A block is a whole page of its own.
const isBlock = computed(() => /^\/blocks\/./.test(route.path));
</script>

<template>
  <div v-if="isBlock" :data-example="route.path.replace('/blocks/', '')">
    <slot />
  </div>
  <main v-else-if="isolated !== null" class="p-10">
    <slot />
  </main>
  <div v-else class="min-h-svh">
    <AppHeader @toggle-sidebar="isSidebarOpen = !isSidebarOpen" />
    <div class="flex">
      <AppSidebar v-model:open="isSidebarOpen" />
      <main class="min-w-0 flex-1 p-6 md:p-10">
        <slot />
      </main>
    </div>
  </div>
</template>
