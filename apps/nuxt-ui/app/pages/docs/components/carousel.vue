<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import CarouselArrowsExample from "~/docs/examples/carousel/CarouselArrowsExample.vue";
import CarouselAutoHeightExample from "~/docs/examples/carousel/CarouselAutoHeightExample.vue";
import CarouselAutoScrollExample from "~/docs/examples/carousel/CarouselAutoScrollExample.vue";
import CarouselAutoplayExample from "~/docs/examples/carousel/CarouselAutoplayExample.vue";
import CarouselClassNamesExample from "~/docs/examples/carousel/CarouselClassNamesExample.vue";
import CarouselDotsExample from "~/docs/examples/carousel/CarouselDotsExample.vue";
import CarouselDotsMultipleExample from "~/docs/examples/carousel/CarouselDotsMultipleExample.vue";
import CarouselExample from "~/docs/examples/carousel/CarouselExample.vue";
import CarouselFadeExample from "~/docs/examples/carousel/CarouselFadeExample.vue";
import CarouselItemsExample from "~/docs/examples/carousel/CarouselItemsExample.vue";
import CarouselItemsMultipleExample from "~/docs/examples/carousel/CarouselItemsMultipleExample.vue";
import CarouselOrientationExample from "~/docs/examples/carousel/CarouselOrientationExample.vue";
import CarouselPrevNextExample from "~/docs/examples/carousel/CarouselPrevNextExample.vue";
import CarouselPrevNextIconExample from "~/docs/examples/carousel/CarouselPrevNextIconExample.vue";
import CarouselThumbnailsExample from "~/docs/examples/carousel/CarouselThumbnailsExample.vue";
import CarouselWheelGesturesExample from "~/docs/examples/carousel/CarouselWheelGesturesExample.vue";
const demo1 = { prevIcon: "i-lucide-chevron-left", nextIcon: "i-lucide-chevron-right" };
</script>
<template>
  <DocsPage slug="carousel">
    <DocsSection title="Usage">
      <DocsDemo frame-class="!p-0" overflow-hidden v-slot="{ props }">
        <CarouselExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Items">
      <DocsDemo frame-class="p-8" v-slot="{ props }">
        <CarouselItemsExample v-bind="props" />
      </DocsDemo>
      <DocsDemo frame-class="p-8 px-16" v-slot="{ props }">
        <CarouselItemsMultipleExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Orientation">
      <DocsDemo frame-class="p-8" v-slot="{ props }">
        <CarouselOrientationExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Arrows">
      <DocsDemo frame-class="p-8" v-slot="{ props }">
        <CarouselArrowsExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Prev / Next">
      <DocsDemo frame-class="p-8" v-slot="{ props }">
        <CarouselPrevNextExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Prev / Next Icons">
      <DocsDemo
        :props="demo1"
        :controls="[
          { key: 'prevIcon', label: 'prevIcon' },
          { key: 'nextIcon', label: 'nextIcon' },
        ]"
        frame-class="p-8"
        v-slot="{ props }"
      >
        <CarouselPrevNextIconExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Dots">
      <DocsDemo frame-class="p-8 pb-12" v-slot="{ props }">
        <CarouselDotsExample v-bind="props" />
      </DocsDemo>
      <DocsDemo frame-class="p-8 px-16 pb-12" v-slot="{ props }">
        <CarouselDotsMultipleExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Autoplay">
      <DocsDemo frame-class="p-8 px-16 pb-12" v-slot="{ props }">
        <CarouselAutoplayExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Auto Scroll">
      <DocsDemo frame-class="p-8 px-16 pb-12" v-slot="{ props }">
        <CarouselAutoScrollExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Auto Height">
      <DocsDemo frame-class="p-8 pt-16" v-slot="{ props }">
        <CarouselAutoHeightExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Class Names">
      <DocsDemo frame-class="p-8" v-slot="{ props }">
        <CarouselClassNamesExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Fade">
      <DocsDemo frame-class="p-8 pb-12" v-slot="{ props }">
        <CarouselFadeExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Wheel Gestures">
      <DocsDemo frame-class="p-8 px-16" v-slot="{ props }">
        <CarouselWheelGesturesExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With thumbnails">
      <DocsDemo frame-class="p-8 px-16" v-slot="{ props }">
        <CarouselThumbnailsExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
