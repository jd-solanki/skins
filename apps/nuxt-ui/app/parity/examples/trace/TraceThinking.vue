<script setup lang="ts">
import TraceTurn from "./TraceTurn.vue";

const sent = ref(true);
</script>

<template>
  <div class="flex min-h-72 w-full max-w-sm flex-col gap-4 py-6 text-sm">
    <TraceTurn
      v-if="sent"
      question="Why is the checkout deploy so slow?"
      answer="Image optimization is the bottleneck. Key its cache on the lockfile and the image directory instead of the commit hash."
    >
      <UChatReasoning
        icon="i-lucide-brain"
        text="The build log shows install and compile finish in under a minute. Image optimization takes almost four, and it reruns on every deploy because the cache key includes the commit hash."
      />
    </TraceTurn>
    <UButton
      color="neutral"
      variant="outline"
      size="sm"
      class="mt-auto self-start"
      :label="sent ? 'Reset' : 'Send message'"
      @click="sent = !sent"
    />
  </div>
</template>
