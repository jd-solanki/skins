<script setup lang="ts">
defineProps<{
  name: string;
  /** The id of the same example in the shadcn/ui docs. Absent on this project's own examples. */
  docs?: string;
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
    <h2 class="text-sm font-medium">
      {{ name }}
      <span class="font-normal text-muted">{{ docs ? "from the shadcn/ui docs" : "our own" }}</span>
    </h2>
    <p v-if="noCounterpart" class="text-sm text-muted">No counterpart: {{ noCounterpart }}</p>
    <div :data-example="name" :data-no-counterpart="noCounterpart">
      <slot />
    </div>
  </section>
</template>
