<script setup lang="ts">
const tags = Array.from({ length: 20 }, (_, index) => `v1.2.0-beta.${20 - index}`);
const cover =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 3 4'%3E%3Crect width='3' height='4' fill='%23888'/%3E%3C/svg%3E";
const artists = ["Ornella Binni", "Tom Byrom", "Vladimir Malyavko"];
const oneDirectionOnly = "Nuxt UI's ScrollArea scrolls along its `orientation` only.";
</script>

<template>
  <ComponentPage slug="scroll-area">
    <Example name="Default">
      <UScrollArea class="h-72 w-48 rounded-md border border-default">
        <div class="p-4">
          <h4 class="mb-4 text-sm leading-none font-medium">Tags</h4>
          <div v-for="tag in tags" :key="tag">
            <div class="text-sm">{{ tag }}</div>
            <USeparator class="my-2" />
          </div>
        </div>
      </UScrollArea>
    </Example>
    <Example name="Horizontal">
      <UScrollArea
        orientation="horizontal"
        class="w-96 rounded-md border border-default whitespace-nowrap"
      >
        <div class="flex w-max gap-4 p-4">
          <figure v-for="artist in artists" :key="artist" class="shrink-0">
            <img :src="cover" alt="" class="h-52 w-39 rounded-md object-cover" />
            <figcaption class="pt-2 text-xs text-muted">{{ artist }}</figcaption>
          </figure>
        </div>
      </UScrollArea>
    </Example>
    <Example name="Nothing To Scroll">
      <UScrollArea class="h-32 w-48 rounded-md border border-default">
        <div class="p-4 text-sm">v1.2.0-beta.1</div>
      </UScrollArea>
    </Example>
    <Example name="Both Directions" :no-counterpart="oneDirectionOnly" />
  </ComponentPage>
</template>
