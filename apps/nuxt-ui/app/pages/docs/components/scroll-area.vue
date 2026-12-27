<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import ScrollAreaDefaultSlotExample from "~/docs/examples/scroll-area/ScrollAreaDefaultSlotExample.vue";
import ScrollAreaExample from "~/docs/examples/scroll-area/ScrollAreaExample.vue";
import ScrollAreaExternalScrollExample from "~/docs/examples/scroll-area/ScrollAreaExternalScrollExample.vue";
import ScrollAreaInfiniteScrollExample from "~/docs/examples/scroll-area/ScrollAreaInfiniteScrollExample.vue";
import ScrollAreaItemsExample from "~/docs/examples/scroll-area/ScrollAreaItemsExample.vue";
import ScrollAreaMasonryLayoutExample from "~/docs/examples/scroll-area/ScrollAreaMasonryLayoutExample.vue";
import ScrollAreaOrientationExample from "~/docs/examples/scroll-area/ScrollAreaOrientationExample.vue";
import ScrollAreaResponsiveLanesExample from "~/docs/examples/scroll-area/ScrollAreaResponsiveLanesExample.vue";
import ScrollAreaScrollToExample from "~/docs/examples/scroll-area/ScrollAreaScrollToExample.vue";
import ScrollAreaShadowExample from "~/docs/examples/scroll-area/ScrollAreaShadowExample.vue";
import ScrollAreaVirtualizeExample from "~/docs/examples/scroll-area/ScrollAreaVirtualizeExample.vue";
const demo1 = { orientation: "horizontal" };
const demo2 = { orientation: "vertical" };
const demo3 = { orientation: "vertical", lanes: 3, gap: 16 };
const demo4 = { orientation: "vertical" };
</script>
<template>
  <DocsPage slug="scroll-area">
    <DocsSection title="Usage">
      <DocsDemo frame-class="!p-0" overflow-hidden v-slot="{ props }">
        <ScrollAreaExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Items">
      <DocsDemo frame-class="!p-0" overflow-hidden v-slot="{ props }">
        <ScrollAreaItemsExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Orientation">
      <DocsDemo
        :props="demo1"
        :controls="[
          { key: 'orientation', label: 'orientation', items: ['vertical', 'horizontal'] },
        ]"
        frame-class="!p-0"
        overflow-hidden
        v-slot="{ props }"
      >
        <ScrollAreaOrientationExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Virtualize">
      <DocsDemo
        :props="demo2"
        :controls="[
          { key: 'orientation', label: 'orientation', items: ['vertical', 'horizontal'] },
        ]"
        frame-class="!p-0"
        overflow-hidden
        v-slot="{ props }"
      >
        <ScrollAreaVirtualizeExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Shadow">
      <DocsDemo v-slot="{ props }">
        <ScrollAreaShadowExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="As masonry layout">
      <DocsDemo
        :props="demo3"
        :controls="[
          { key: 'orientation', label: 'orientation', items: ['vertical', 'horizontal'] },
          { key: 'lanes', label: 'lanes' },
          { key: 'gap', label: 'gap' },
        ]"
        frame-class="!p-0"
        overflow-hidden
        v-slot="{ props }"
      >
        <ScrollAreaMasonryLayoutExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With responsive lanes">
      <DocsDemo frame-class="!p-0" overflow-hidden v-slot="{ props }">
        <ScrollAreaResponsiveLanesExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With external scroll element">
      <DocsDemo
        :props="demo4"
        :controls="[
          { key: 'orientation', label: 'orientation', items: ['vertical', 'horizontal'] },
        ]"
        frame-class="!p-0"
        overflow-hidden
        v-slot="{ props }"
      >
        <ScrollAreaExternalScrollExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With programmatic scroll">
      <DocsDemo frame-class="!p-0" overflow-hidden v-slot="{ props }">
        <ScrollAreaScrollToExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With infinite scroll">
      <DocsDemo frame-class="!p-0" overflow-hidden v-slot="{ props }">
        <ScrollAreaInfiniteScrollExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With default slot">
      <DocsDemo frame-class="!p-0" v-slot="{ props }">
        <ScrollAreaDefaultSlotExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
