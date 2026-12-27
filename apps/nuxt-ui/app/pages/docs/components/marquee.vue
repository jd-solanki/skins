<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import MarqueeScreenshots from "~/docs/examples/marquee/MarqueeScreenshots.vue";
import MarqueeTestimonials from "~/docs/examples/marquee/MarqueeTestimonials.vue";
const demo1 = { pauseOnHover: true };
const demo2 = { reverse: true };
const demo3 = { orientation: "vertical" };
const demo4 = { repeat: 6 };
const demo5 = { overlay: false };
</script>
<template>
  <DocsPage slug="marquee">
    <DocsSection title="Usage">
      <DocsDemo theme="marquee" v-slot="{ props }">
        <UMarquee v-bind="props"
          ><UIcon name="i-simple-icons-github" class="size-10 shrink-0"></UIcon>
          <UIcon name="i-simple-icons-discord" class="size-10 shrink-0"></UIcon>
          <UIcon name="i-simple-icons-x" class="size-10 shrink-0"></UIcon>
          <UIcon name="i-simple-icons-instagram" class="size-10 shrink-0"></UIcon>
          <UIcon name="i-simple-icons-linkedin" class="size-10 shrink-0"></UIcon>
          <UIcon name="i-simple-icons-facebook" class="size-10 shrink-0"></UIcon
        ></UMarquee>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Pause on Hover">
      <DocsDemo
        theme="marquee"
        :props="demo1"
        :controls="[{ key: 'pauseOnHover', label: 'pauseOnHover' }]"
        v-slot="{ props }"
      >
        <UMarquee v-bind="props"
          ><UIcon name="i-simple-icons-github" class="size-10 shrink-0"></UIcon>
          <UIcon name="i-simple-icons-discord" class="size-10 shrink-0"></UIcon>
          <UIcon name="i-simple-icons-x" class="size-10 shrink-0"></UIcon>
          <UIcon name="i-simple-icons-instagram" class="size-10 shrink-0"></UIcon>
          <UIcon name="i-simple-icons-linkedin" class="size-10 shrink-0"></UIcon>
          <UIcon name="i-simple-icons-facebook" class="size-10 shrink-0"></UIcon
        ></UMarquee>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Reverse">
      <DocsDemo
        theme="marquee"
        :props="demo2"
        :controls="[{ key: 'reverse', label: 'reverse' }]"
        v-slot="{ props }"
      >
        <UMarquee v-bind="props"
          ><UIcon name="i-simple-icons-github" class="size-10 shrink-0"></UIcon>
          <UIcon name="i-simple-icons-discord" class="size-10 shrink-0"></UIcon>
          <UIcon name="i-simple-icons-x" class="size-10 shrink-0"></UIcon>
          <UIcon name="i-simple-icons-instagram" class="size-10 shrink-0"></UIcon>
          <UIcon name="i-simple-icons-linkedin" class="size-10 shrink-0"></UIcon>
          <UIcon name="i-simple-icons-facebook" class="size-10 shrink-0"></UIcon
        ></UMarquee>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Orientation">
      <DocsDemo
        theme="marquee"
        :props="demo3"
        :controls="[{ key: 'orientation', label: 'orientation' }]"
        frame-class="h-96"
        v-slot="{ props }"
      >
        <UMarquee v-bind="props"
          ><UIcon name="i-simple-icons-github" class="size-10 shrink-0"></UIcon>
          <UIcon name="i-simple-icons-discord" class="size-10 shrink-0"></UIcon>
          <UIcon name="i-simple-icons-x" class="size-10 shrink-0"></UIcon>
          <UIcon name="i-simple-icons-instagram" class="size-10 shrink-0"></UIcon>
          <UIcon name="i-simple-icons-linkedin" class="size-10 shrink-0"></UIcon>
          <UIcon name="i-simple-icons-facebook" class="size-10 shrink-0"></UIcon
        ></UMarquee>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Repeat">
      <DocsDemo
        theme="marquee"
        :props="demo4"
        :controls="[{ key: 'repeat', label: 'repeat' }]"
        v-slot="{ props }"
      >
        <UMarquee v-bind="props"
          ><UIcon name="i-simple-icons-github" class="size-10 shrink-0"></UIcon>
          <UIcon name="i-simple-icons-discord" class="size-10 shrink-0"></UIcon>
          <UIcon name="i-simple-icons-x" class="size-10 shrink-0"></UIcon>
          <UIcon name="i-simple-icons-instagram" class="size-10 shrink-0"></UIcon>
          <UIcon name="i-simple-icons-linkedin" class="size-10 shrink-0"></UIcon>
          <UIcon name="i-simple-icons-facebook" class="size-10 shrink-0"></UIcon
        ></UMarquee>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Overlay">
      <DocsDemo
        theme="marquee"
        :props="demo5"
        :controls="[{ key: 'overlay', label: 'overlay' }]"
        v-slot="{ props }"
      >
        <UMarquee v-bind="props"
          ><UIcon name="i-simple-icons-github" class="size-10 shrink-0"></UIcon>
          <UIcon name="i-simple-icons-discord" class="size-10 shrink-0"></UIcon>
          <UIcon name="i-simple-icons-x" class="size-10 shrink-0"></UIcon>
          <UIcon name="i-simple-icons-instagram" class="size-10 shrink-0"></UIcon>
          <UIcon name="i-simple-icons-linkedin" class="size-10 shrink-0"></UIcon>
          <UIcon name="i-simple-icons-facebook" class="size-10 shrink-0"></UIcon
        ></UMarquee>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Testimonials">
      <DocsDemo frame-class="px-0" overflow-hidden v-slot="{ props }">
        <MarqueeTestimonials v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Screenshots">
      <DocsDemo frame-class="!p-0" overflow-hidden v-slot="{ props }">
        <MarqueeScreenshots v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
