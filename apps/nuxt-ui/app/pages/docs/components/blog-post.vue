<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
const demo1 = { title: "Introducing Nuxt Icon v1", class: "w-96" };
const demo2 = {
  title: "Introducing Nuxt Icon v1",
  description:
    "Discover Nuxt Icon v1 - a modern, versatile, and customizable icon solution for your Nuxt projects.",
  class: "w-96",
};
const demo3 = {
  title: "Introducing Nuxt Icon v1",
  description:
    "Discover Nuxt Icon v1 - a modern, versatile, and customizable icon solution for your Nuxt projects.",
  date: "2024-11-25",
  class: "w-96",
};
const demo4 = {
  title: "Introducing Nuxt Icon v1",
  description:
    "Discover Nuxt Icon v1 - a modern, versatile, and customizable icon solution for your Nuxt projects.",
  badge: "Release",
  class: "w-96",
};
const demo5 = {
  title: "Introducing Nuxt Icon v1",
  description:
    "Discover Nuxt Icon v1 - a modern, versatile, and customizable icon solution for your Nuxt projects.",
  badge: { label: "Release", color: "primary", variant: "solid" },
  class: "w-96",
};
const demo6 = {
  title: "Introducing Nuxt Icon v1",
  description:
    "Discover Nuxt Icon v1 - a modern, versatile, and customizable icon solution for your Nuxt projects.",
  image: "https://nuxt.com/assets/blog/nuxt-icon/cover.png",
  date: "2024-11-25",
  class: "w-96",
};
const demo7 = {
  title: "Introducing Nuxt Icon v1",
  description:
    "Discover Nuxt Icon v1 - a modern, versatile, and customizable icon solution for your Nuxt projects.",
  image: "https://nuxt.com/assets/blog/nuxt-icon/cover.png",
  date: "2024-11-25",
  authors: [
    {
      name: "Anthony Fu",
      description: "antfu7",
      avatar: { src: "https://github.com/antfu.png", loading: "lazy" },
      to: "https://github.com/antfu",
      target: "_blank",
    },
  ],
  class: "w-96",
};
const demo8 = {
  title: "Introducing Nuxt Icon v1",
  description:
    "Discover Nuxt Icon v1 - a modern, versatile, and customizable icon solution for your Nuxt projects.",
  image: "https://nuxt.com/assets/blog/nuxt-icon/cover.png",
  date: "2024-11-25",
  authors: [
    {
      name: "Anthony Fu",
      description: "antfu7",
      avatar: { src: "https://github.com/antfu.png", loading: "lazy" },
      to: "https://github.com/antfu",
      target: "_blank",
    },
    {
      name: "Benjamin Canac",
      description: "benjamincanac",
      avatar: { src: "https://github.com/benjamincanac.png", loading: "lazy" },
      to: "https://github.com/benjamincanac",
      target: "_blank",
    },
  ],
  class: "w-96",
};
const demo9 = {
  title: "Introducing Nuxt Icon v1",
  description:
    "Discover Nuxt Icon v1 - a modern, versatile, and customizable icon solution for your Nuxt projects.",
  image: "https://nuxt.com/assets/blog/nuxt-icon/cover.png",
  date: "2024-11-25",
  to: "https://nuxt.com/blog/nuxt-icon-v1-0",
  target: "_blank",
  class: "w-96",
};
const demo10 = {
  title: "Introducing Nuxt Icon v1",
  description:
    "Discover Nuxt Icon v1 - a modern, versatile, and customizable icon solution for your Nuxt projects.",
  image: "https://nuxt.com/assets/blog/nuxt-icon/cover.png",
  date: "2024-11-25",
  to: "https://nuxt.com/blog/nuxt-icon-v1-0",
  target: "_blank",
  variant: "naked",
  class: "w-96",
};
const demo11 = {
  title: "Introducing Nuxt Icon v1",
  description:
    "Discover Nuxt Icon v1 - a modern, versatile, and customizable icon solution for your Nuxt projects.",
  image: "https://nuxt.com/assets/blog/nuxt-icon/cover.png",
  date: "2024-11-25",
  to: "https://nuxt.com/blog/nuxt-icon-v1-0",
  target: "_blank",
  orientation: "horizontal",
  variant: "outline",
};
</script>
<template>
  <DocsPage slug="blog-post">
    <DocsSection title="Usage">
      <DocsDemo>
        <UBlogPost
          title="Introducing Nuxt Icon v1"
          description="Discover Nuxt Icon v1 - a modern, versatile, and customizable icon solution for your Nuxt projects."
          image="https://nuxt.com/assets/blog/nuxt-icon/cover.png"
          date="2024-11-25"
          :authors="
            [
              {
                name: 'Anthony Fu',
                description: 'antfu7',
                avatar: { src: 'https://github.com/antfu.png', loading: 'lazy' },
                to: 'https://github.com/antfu',
                target: '_blank',
              },
            ] as any
          "
          to="https://nuxt.com/blog/nuxt-icon-v1-0"
          target="_blank"
          class="w-96"
        >
        </UBlogPost>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Title">
      <DocsDemo
        theme="blogPost"
        :props="demo1"
        :controls="[{ key: 'title', label: 'title' }]"
        v-slot="{ props }"
      >
        <UBlogPost v-bind="props"></UBlogPost>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Description">
      <DocsDemo
        theme="blogPost"
        :props="demo2"
        :controls="[{ key: 'description', label: 'description' }]"
        v-slot="{ props }"
      >
        <UBlogPost v-bind="props"></UBlogPost>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Date">
      <DocsDemo
        theme="blogPost"
        :props="demo3"
        :controls="[{ key: 'date', label: 'date' }]"
        v-slot="{ props }"
      >
        <UBlogPost v-bind="props"></UBlogPost>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Badge">
      <DocsDemo
        theme="blogPost"
        :props="demo4"
        :controls="[{ key: 'badge', label: 'badge' }]"
        v-slot="{ props }"
      >
        <UBlogPost v-bind="props"></UBlogPost>
      </DocsDemo>
      <DocsDemo theme="blogPost" :props="demo5" v-slot="{ props }">
        <UBlogPost v-bind="props"></UBlogPost>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Image">
      <DocsDemo
        theme="blogPost"
        :props="demo6"
        :controls="[{ key: 'image', label: 'image' }]"
        v-slot="{ props }"
      >
        <UBlogPost v-bind="props"></UBlogPost>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Authors">
      <DocsDemo theme="blogPost" :props="demo7" v-slot="{ props }">
        <UBlogPost v-bind="props"></UBlogPost>
      </DocsDemo>
      <DocsDemo theme="blogPost" :props="demo8" v-slot="{ props }">
        <UBlogPost v-bind="props"></UBlogPost>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Link">
      <DocsDemo
        theme="blogPost"
        :props="demo9"
        :controls="[{ key: 'to', label: 'to' }]"
        v-slot="{ props }"
      >
        <UBlogPost v-bind="props"></UBlogPost>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Variant">
      <DocsDemo
        theme="blogPost"
        :props="demo10"
        :controls="[{ key: 'variant', label: 'variant' }]"
        v-slot="{ props }"
      >
        <UBlogPost v-bind="props"></UBlogPost>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Orientation">
      <DocsDemo
        theme="blogPost"
        :props="demo11"
        :controls="[
          { key: 'orientation', label: 'orientation' },
          { key: 'variant', label: 'variant' },
        ]"
        v-slot="{ props }"
      >
        <UBlogPost v-bind="props"></UBlogPost>
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
