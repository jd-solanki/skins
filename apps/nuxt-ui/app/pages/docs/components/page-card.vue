<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import PageCardTestimonialExample from "~/docs/examples/page/PageCardTestimonialExample.vue";
const demo1 = { title: "Tailwind CSS", class: "w-96" };
const demo2 = {
  title: "Tailwind CSS",
  description: "Nuxt UI integrates with latest Tailwind CSS, bringing significant improvements.",
  class: "w-96",
};
const demo3 = {
  title: "Tailwind CSS",
  description: "Nuxt UI integrates with latest Tailwind CSS, bringing significant improvements.",
  icon: "i-simple-icons-tailwindcss",
  class: "w-96",
};
const demo4 = {
  title: "Tailwind CSS",
  description: "Nuxt UI integrates with latest Tailwind CSS, bringing significant improvements.",
  icon: "i-simple-icons-tailwindcss",
  to: "https://tailwindcss.com/blog/tailwindcss-v4",
  target: "_blank",
  class: "w-96",
};
const demo5 = {
  title: "Tailwind CSS",
  description: "Nuxt UI integrates with latest Tailwind CSS, bringing significant improvements.",
  icon: "i-simple-icons-tailwindcss",
  to: "https://tailwindcss.com/blog/tailwindcss-v4",
  target: "_blank",
  variant: "soft",
  class: "w-96",
};
const demo6 = {
  title: "Tailwind CSS",
  description: "Nuxt UI integrates with latest Tailwind CSS, bringing significant improvements.",
  icon: "i-simple-icons-tailwindcss",
  orientation: "horizontal",
};
const demo7 = {
  title: "Tailwind CSS",
  description: "Nuxt UI integrates with latest Tailwind CSS, bringing significant improvements.",
  icon: "i-simple-icons-tailwindcss",
  orientation: "horizontal",
  reverse: true,
};
const demo8 = {
  title: "Tailwind CSS",
  description: "Nuxt UI integrates with latest Tailwind CSS, bringing significant improvements.",
  icon: "i-simple-icons-tailwindcss",
  orientation: "horizontal",
  highlight: true,
  highlightColor: "primary",
};
const demo9 = {
  title: "Tailwind CSS",
  description: "Nuxt UI integrates with latest Tailwind CSS, bringing significant improvements.",
  icon: "i-simple-icons-tailwindcss",
  orientation: "horizontal",
  spotlight: true,
  spotlightColor: "primary",
};
</script>
<template>
  <DocsPage slug="page-card">
    <DocsSection title="Usage">
      <DocsDemo>
        <UPageCard
          title="Tailwind CSS"
          description="Nuxt UI integrates with latest Tailwind CSS, bringing significant improvements."
          icon="i-simple-icons-tailwindcss"
          class="w-96"
        >
          <img src="/tailwindcss-v4.svg" alt="Tailwind CSS" class="w-full" />
        </UPageCard>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Title">
      <DocsDemo
        theme="pageCard"
        :props="demo1"
        :controls="[{ key: 'title', label: 'title' }]"
        v-slot="{ props }"
      >
        <UPageCard v-bind="props"></UPageCard>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Description">
      <DocsDemo
        theme="pageCard"
        :props="demo2"
        :controls="[{ key: 'description', label: 'description' }]"
        v-slot="{ props }"
      >
        <UPageCard v-bind="props"></UPageCard>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Icon">
      <DocsDemo
        theme="pageCard"
        :props="demo3"
        :controls="[{ key: 'icon', label: 'icon' }]"
        v-slot="{ props }"
      >
        <UPageCard v-bind="props"></UPageCard>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Link">
      <DocsDemo
        theme="pageCard"
        :props="demo4"
        :controls="[{ key: 'to', label: 'to' }]"
        v-slot="{ props }"
      >
        <UPageCard v-bind="props"></UPageCard>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Variant">
      <DocsDemo
        theme="pageCard"
        :props="demo5"
        :controls="[{ key: 'variant', label: 'variant' }]"
        v-slot="{ props }"
      >
        <UPageCard v-bind="props"></UPageCard>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Orientation">
      <DocsDemo
        theme="pageCard"
        :props="demo6"
        :controls="[{ key: 'orientation', label: 'orientation' }]"
        v-slot="{ props }"
      >
        <UPageCard v-bind="props"
          ><img src="/tailwindcss-v4.svg" alt="Tailwind CSS" class="w-full"
        /></UPageCard>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Reverse">
      <DocsDemo
        theme="pageCard"
        :props="demo7"
        :controls="[
          { key: 'orientation', label: 'orientation' },
          { key: 'reverse', label: 'reverse' },
        ]"
        v-slot="{ props }"
      >
        <UPageCard v-bind="props"
          ><img src="/tailwindcss-v4.svg" alt="Tailwind CSS" class="w-full"
        /></UPageCard>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Highlight">
      <DocsDemo
        theme="pageCard"
        :props="demo8"
        :controls="[
          { key: 'highlight', label: 'highlight' },
          { key: 'highlightColor', label: 'highlightColor' },
        ]"
        v-slot="{ props }"
      >
        <UPageCard v-bind="props"
          ><img src="/tailwindcss-v4.svg" alt="Tailwind CSS" class="w-full"
        /></UPageCard>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Spotlight">
      <DocsDemo
        theme="pageCard"
        :props="demo9"
        :controls="[
          { key: 'spotlight', label: 'spotlight' },
          { key: 'spotlightColor', label: 'spotlightColor' },
        ]"
        v-slot="{ props }"
      >
        <UPageCard v-bind="props"
          ><img src="/tailwindcss-v4.svg" alt="Tailwind CSS" class="w-full"
        /></UPageCard>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="As a testimonial">
      <DocsDemo v-slot="{ props }">
        <PageCardTestimonialExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
