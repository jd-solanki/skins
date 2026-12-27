<script setup lang="ts">
const { look } = useLook();
const items = looks.map(({ value, label }) => ({ value, label }));
</script>

<template>
  <UTabs v-model="look" :items="items" :content="false" size="sm" aria-label="Design system" />
</template>
