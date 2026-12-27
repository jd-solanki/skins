<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
const demo1 = {
  posts: [
    {
      title: "Nuxt Icon v1",
      description: "Discover Nuxt Icon v1!",
      image: "https://nuxt.com/assets/blog/nuxt-icon/cover.png",
      date: "2024-11-25",
    },
    {
      title: "Nuxt 3.14",
      description: "Nuxt 3.14 is out!",
      image: "https://nuxt.com/assets/blog/v3.14.png",
      date: "2024-11-04",
    },
    {
      title: "Nuxt 3.13",
      description: "Nuxt 3.13 is out!",
      image: "https://nuxt.com/assets/blog/v3.13.png",
      date: "2024-08-22",
    },
  ],
};
const demo2 = {
  orientation: "vertical",
  posts: [
    {
      title: "Nuxt Icon v1",
      description: "Discover Nuxt Icon v1!",
      image: "https://nuxt.com/assets/blog/nuxt-icon/cover.png",
      date: "2024-11-25",
    },
    {
      title: "Nuxt 3.14",
      description: "Nuxt 3.14 is out!",
      image: "https://nuxt.com/assets/blog/v3.14.png",
      date: "2024-11-04",
    },
    {
      title: "Nuxt 3.13",
      description: "Nuxt 3.13 is out!",
      image: "https://nuxt.com/assets/blog/v3.13.png",
      date: "2024-08-22",
    },
  ],
};
</script>
<template>
  <DocsPage slug="blog-posts">
    <DocsSection title="Posts">
      <DocsDemo theme="blogPosts" :props="demo1" v-slot="{ props }">
        <UBlogPosts v-bind="props"></UBlogPosts>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Orientation">
      <DocsDemo
        theme="blogPosts"
        :props="demo2"
        :controls="[{ key: 'orientation', label: 'orientation' }]"
        v-slot="{ props }"
      >
        <UBlogPosts v-bind="props"></UBlogPosts>
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
