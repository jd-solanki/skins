<script setup lang="ts">
definePageMeta({ layout: false });

const isolated = useIsolatedExample();
const route = useRoute();

// A block is a whole page of its own.
const block = computed(() => route.path.match(/^\/parity\/blocks\/(.+)/)?.[1]);
</script>

<template>
  <div v-if="block" :data-example="block">
    <NuxtPage />
  </div>
  <main v-else-if="isolated !== null" class="p-10">
    <NuxtPage />
  </main>
  <NuxtLayout v-else name="default">
    <main class="p-6 md:p-10">
      <NuxtPage />
    </main>
  </NuxtLayout>
</template>
