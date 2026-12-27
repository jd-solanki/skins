<script setup lang="ts">
const appConfig = useAppConfig();
// Nuxt UI's own examples expect the navigation of the site around them here.
provide("navigation", ref(componentNavigation));
</script>

<template>
  <UApp :toaster="appConfig.toaster">
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
