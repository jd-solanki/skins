<script setup lang="ts">
import { findEntry, type Slug } from "@skins/catalog";

const props = defineProps<{ slug: Slug }>();

const isolated = useIsolatedExample();
const entry = computed(() => findEntry(props.slug));
</script>

<template>
  <slot v-if="isolated !== null" />
  <div v-else class="flex max-w-3xl flex-col gap-10">
    <header>
      <h1 class="text-2xl font-semibold">{{ entry.shadcn }}</h1>
      <p class="text-sm text-muted">
        Nuxt UI: {{ entry.nuxt.join(", ") }}.
        <a
          class="underline"
          :href="`https://ui.shadcn.com/docs/components/base/${slug}`"
          target="_blank"
          rel="noreferrer"
          >shadcn/ui docs</a
        >
      </p>
    </header>
    <slot />
  </div>
</template>
