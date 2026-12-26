<script setup lang="ts">
const slides = [1, 2, 3, 4, 5];
const notes = [
  "Short note.",
  "A longer note that needs several lines, so it makes this slide taller than its neighbour.",
  "Another short note.",
];
</script>

<template>
  <ComponentPage slug="carousel">
    <Example name="Default">
      <UCarousel v-slot="{ item }" arrows :items="slides" class="mx-auto w-full max-w-xs">
        <div class="p-1">
          <UCard>
            <div class="flex aspect-square items-center justify-center">
              <span class="text-3xl font-semibold">{{ item }}</span>
            </div>
          </UCard>
        </div>
      </UCarousel>
    </Example>
    <Example name="Start Index">
      <UCarousel
        v-slot="{ item }"
        arrows
        :start-index="2"
        :items="slides"
        class="mx-auto w-full max-w-xs"
      >
        <div class="p-1">
          <UCard>
            <div class="flex aspect-square items-center justify-center">
              <span class="text-3xl font-semibold">{{ item }}</span>
            </div>
          </UCard>
        </div>
      </UCarousel>
    </Example>
    <Example name="Sizes">
      <UCarousel
        v-slot="{ item }"
        arrows
        align="start"
        :items="slides"
        class="mx-auto w-full max-w-sm"
        :ui="{ item: 'basis-1/3' }"
      >
        <div class="p-1">
          <UCard>
            <div class="flex aspect-square items-center justify-center">
              <span class="text-3xl font-semibold">{{ item }}</span>
            </div>
          </UCard>
        </div>
      </UCarousel>
    </Example>
    <Example name="Spacing">
      <UCarousel
        v-slot="{ item }"
        arrows
        align="start"
        :items="slides"
        class="mx-auto w-full max-w-sm"
        :ui="{ container: '-ms-1', item: 'basis-1/2 ps-1' }"
      >
        <div class="p-1">
          <UCard>
            <div class="flex aspect-square items-center justify-center">
              <span class="text-3xl font-semibold">{{ item }}</span>
            </div>
          </UCard>
        </div>
      </UCarousel>
    </Example>
    <Example name="Vertical">
      <UCarousel
        v-slot="{ item }"
        arrows
        orientation="vertical"
        align="start"
        :items="slides"
        class="mx-auto my-12 w-full max-w-xs"
        :ui="{ container: 'h-[270px]', item: 'basis-1/2' }"
      >
        <UCard>
          <div class="flex items-center justify-center">
            <span class="text-3xl font-semibold">{{ item }}</span>
          </div>
        </UCard>
      </UCarousel>
    </Example>
    <Example name="Uneven Slides">
      <UCarousel
        v-slot="{ item }"
        arrows
        align="start"
        :items="notes"
        class="mx-auto w-full max-w-sm"
        :ui="{ item: 'basis-1/2' }"
      >
        <div class="h-full rounded-xl border p-4 text-sm">{{ item }}</div>
      </UCarousel>
    </Example>
    <Example name="Dots" no-counterpart="shadcn/ui's Carousel has no dots.">
      <UCarousel v-slot="{ item }" arrows dots :items="slides" class="mx-auto mb-7 w-full max-w-xs">
        <div class="p-1">
          <UCard>
            <div class="flex aspect-square items-center justify-center">
              <span class="text-3xl font-semibold">{{ item }}</span>
            </div>
          </UCard>
        </div>
      </UCarousel>
    </Example>
  </ComponentPage>
</template>
