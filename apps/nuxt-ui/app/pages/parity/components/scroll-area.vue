<script setup lang="ts">
const tags = Array.from({ length: 50 }, (_, index) => `v1.2.0-beta.${50 - index}`);
const works = [
  {
    artist: "Ornella Binni",
    art: "https://images.unsplash.com/photo-1465869185982-5a1a7522cbcb?auto=format&fit=crop&w=300&q=80",
  },
  {
    artist: "Tom Byrom",
    art: "https://images.unsplash.com/photo-1548516173-3cabfa4607e9?auto=format&fit=crop&w=300&q=80",
  },
  {
    artist: "Vladimir Malyavko",
    art: "https://images.unsplash.com/photo-1494337480532-3725c85fd2ab?auto=format&fit=crop&w=300&q=80",
  },
];
const oneDirectionOnly = "Nuxt UI's ScrollArea scrolls along its `orientation` only.";
</script>

<template>
  <ParityPage slug="scroll-area">
    <ParityExample name="Demo" docs="scroll-area-demo">
      <UScrollArea class="h-72 w-48 rounded-md border">
        <div class="p-4">
          <h4 class="mb-4 text-sm leading-none font-medium">Tags</h4>
          <template v-for="tag in tags" :key="tag">
            <div class="text-sm">{{ tag }}</div>
            <USeparator class="my-2" />
          </template>
        </div>
      </UScrollArea>
    </ParityExample>
    <ParityExample name="Horizontal Demo" docs="scroll-area-horizontal-demo">
      <UScrollArea orientation="horizontal" class="w-96 rounded-md border whitespace-nowrap">
        <div class="flex w-max space-x-4 p-4">
          <figure v-for="{ artist, art } in works" :key="artist" class="shrink-0">
            <div class="overflow-hidden rounded-md">
              <img
                :src="art"
                :alt="`Photo by ${artist}`"
                class="aspect-[3/4] h-fit w-fit object-cover"
                width="300"
                height="400"
              />
            </div>
            <figcaption class="pt-2 text-xs text-muted-foreground">
              Photo by <span class="font-semibold text-foreground">{{ artist }}</span>
            </figcaption>
          </figure>
        </div>
      </UScrollArea>
    </ParityExample>
    <ParityExample name="Nothing To Scroll">
      <UScrollArea class="h-32 w-48 rounded-md border border-default">
        <div class="p-4 text-sm">v1.2.0-beta.1</div>
      </UScrollArea>
    </ParityExample>
    <ParityExample name="Both Directions" :no-counterpart="oneDirectionOnly" />
  </ParityPage>
</template>
