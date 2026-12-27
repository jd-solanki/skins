<script setup lang="ts">
const slides = [1, 2, 3, 4, 5];
const notes = [
  "Short note.",
  "A longer note that needs several lines, so it makes this slide taller than its neighbour.",
  "Another short note.",
];

// Nuxt UI's Card has other paddings from the `sm` breakpoint on, so the padding is set for both.
const squareBody = "flex aspect-square items-center justify-center p-6 sm:p-6";

const carousel = useTemplateRef("carousel");
const current = ref(1);
const count = computed(() => carousel.value?.emblaApi?.scrollSnapList().length ?? 0);
</script>

<template>
  <ParityPage slug="carousel">
    <ParityExample name="Demo" docs="carousel-demo"
      ><div class="flex justify-center">
        <UCarousel v-slot="{ item }" arrows :items="slides" class="w-full max-w-[12rem] sm:max-w-xs"
          ><div class="p-1">
            <UCard :ui="{ body: squareBody }"
              ><span class="text-4xl font-semibold">{{ item }}</span></UCard
            >
          </div></UCarousel
        >
      </div></ParityExample
    >
    <ParityExample name="Sizes" docs="carousel-size"
      ><div class="flex justify-center">
        <UCarousel
          v-slot="{ item }"
          arrows
          align="start"
          :items="slides"
          class="w-full max-w-[12rem] sm:max-w-xs md:max-w-sm"
          :ui="{ item: 'basis-1/2 lg:basis-1/3' }"
          ><div class="p-1">
            <UCard :ui="{ body: squareBody }"
              ><span class="text-3xl font-semibold">{{ item }}</span></UCard
            >
          </div></UCarousel
        >
      </div></ParityExample
    >
    <ParityExample name="Spacing" docs="carousel-spacing"
      ><div class="flex justify-center">
        <UCarousel
          v-slot="{ item }"
          arrows
          :items="slides"
          class="w-full max-w-[12rem] sm:max-w-xs md:max-w-sm"
          :ui="{ container: '-ms-1', item: 'basis-1/2 ps-1 lg:basis-1/3' }"
          ><div class="p-1">
            <UCard :ui="{ body: squareBody }"
              ><span class="text-2xl font-semibold">{{ item }}</span></UCard
            >
          </div></UCarousel
        >
      </div></ParityExample
    >
    <ParityExample name="Orientation" docs="carousel-orientation"
      ><div class="flex justify-center py-12">
        <UCarousel
          v-slot="{ item }"
          arrows
          orientation="vertical"
          align="start"
          :items="slides"
          class="w-full max-w-xs"
          :ui="{ container: '-mt-1 h-[270px]', item: 'basis-1/2 pt-1' }"
          ><div class="p-1">
            <UCard :ui="{ body: 'flex items-center justify-center p-6 sm:p-6' }"
              ><span class="text-3xl font-semibold">{{ item }}</span></UCard
            >
          </div></UCarousel
        >
      </div></ParityExample
    >
    <ParityExample name="API" docs="carousel-api"
      ><div class="mx-auto max-w-[10rem] sm:max-w-xs">
        <UCarousel
          ref="carousel"
          v-slot="{ item }"
          arrows
          :items="slides"
          class="w-full max-w-xs"
          @select="(index) => (current = index + 1)"
          ><UCard class="m-px" :ui="{ body: squareBody }"
            ><span class="text-4xl font-semibold">{{ item }}</span></UCard
          ></UCarousel
        >
        <div class="py-2 text-center text-sm text-muted-foreground">
          Slide {{ current }} of {{ count }}
        </div>
      </div></ParityExample
    >
    <ParityExample name="Plugins" docs="carousel-plugin"
      ><div class="flex justify-center">
        <UCarousel
          v-slot="{ item }"
          arrows
          :autoplay="{ delay: 2000, stopOnInteraction: true, stopOnMouseEnter: true }"
          :items="slides"
          class="w-full max-w-[10rem] sm:max-w-xs"
          ><div class="p-1">
            <UCard :ui="{ body: squareBody }"
              ><span class="text-4xl font-semibold">{{ item }}</span></UCard
            >
          </div></UCarousel
        >
      </div></ParityExample
    >
    <ParityExample name="Uneven Slides">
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
    </ParityExample>
    <ParityExample name="Dots" no-counterpart="shadcn/ui's Carousel has no dots.">
      <UCarousel v-slot="{ item }" arrows dots :items="slides" class="mx-auto mb-7 w-full max-w-xs">
        <div class="p-1">
          <UCard>
            <div class="flex aspect-square items-center justify-center">
              <span class="text-3xl font-semibold">{{ item }}</span>
            </div>
          </UCard>
        </div>
      </UCarousel>
    </ParityExample>
  </ParityPage>
</template>
