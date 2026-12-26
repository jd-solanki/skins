<script setup lang="ts">
defineProps<{
  name: string;
  /** Why the other library cannot show this example. Set it in both apps. */
  noCounterpart?: string;
}>();

const isolated = useIsolatedExample();
</script>

<template>
  <div v-if="isolated === name" :data-example="name" :data-no-counterpart="noCounterpart">
    <slot />
  </div>
  <section v-else-if="isolated === null" class="flex flex-col gap-4">
    <h2 class="text-sm font-medium">{{ name }}</h2>
    <p v-if="noCounterpart" class="text-sm text-muted">No counterpart: {{ noCounterpart }}</p>
    <div :data-example="name" :data-no-counterpart="noCounterpart">
      <slot />
    </div>
  </section>
</template>
