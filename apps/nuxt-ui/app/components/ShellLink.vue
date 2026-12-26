<script setup lang="ts">
defineProps<{ to: string }>();
</script>

<template>
  <NuxtLink v-slot="{ href, navigate, isActive }" :to="to" custom>
    <a
      :href="href"
      :class="isActive ? 'font-medium' : 'text-muted hover:text-default'"
      @click="navigate"
    >
      <slot />
    </a>
  </NuxtLink>
</template>
