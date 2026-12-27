<script setup lang="ts">
defineProps<{ slug: string }>();

const frameArea = useTemplateRef("frameArea");
const isInView = ref(false);

// A frame runs only while it is on screen. Each is an app of its own, and in development each keeps
// a connection open for Nuxt's error badge. A browser allows six to one server, so a page of live
// frames would stop the whole app from loading.
onMounted(() => {
  const observer = new IntersectionObserver(([entry]) => {
    isInView.value = entry!.isIntersecting;
  });
  observer.observe(frameArea.value!);
  onBeforeUnmount(() => observer.disconnect());
});
</script>

<template>
  <div
    ref="frameArea"
    class="h-[800px] w-full overflow-hidden rounded-xl border border-default bg-muted"
  >
    <iframe v-if="isInView" :src="`/blocks/${slug}`" :title="slug" class="size-full" />
  </div>
</template>
