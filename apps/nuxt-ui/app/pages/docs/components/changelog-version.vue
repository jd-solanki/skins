<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import ChangelogVersionMarkdownExample from "~/docs/examples/changelog/ChangelogVersionMarkdownExample.vue";
const demo1 = { title: "Introducing Nuxt UI v3", class: "w-full", "ui.container": "max-w-lg" };
const demo2 = {
  title: "Introducing Nuxt UI v3",
  description:
    "Nuxt UI v3 is out! After 1500+ commits, this major redesign brings improved accessibility, Tailwind CSS support, and full Vue compatibility.",
  class: "w-full",
  "ui.container": "max-w-lg",
};
const demo3 = {
  title: "Introducing Nuxt UI v3",
  description:
    "Nuxt UI v3 is out! After 1500+ commits, this major redesign brings improved accessibility, Tailwind CSS support, and full Vue compatibility.",
  date: "2025-03-12",
  class: "w-full",
  "ui.container": "max-w-lg",
};
const demo4 = {
  title: "Introducing Nuxt UI v3",
  description:
    "Nuxt UI v3 is out! After 1500+ commits, this major redesign brings improved accessibility, Tailwind CSS support, and full Vue compatibility.",
  date: "2025-03-12",
  badge: "Release",
  class: "w-full",
  "ui.container": "max-w-lg",
};
const demo5 = {
  title: "Introducing Nuxt UI v3",
  description:
    "Nuxt UI v3 is out! After 1500+ commits, this major redesign brings improved accessibility, Tailwind CSS support, and full Vue compatibility.",
  date: "2025-03-12",
  badge: { label: "Release", color: "primary", variant: "outline" },
  class: "w-full",
  "ui.container": "max-w-lg",
};
const demo6 = {
  title: "Introducing Nuxt UI v3",
  description:
    "Nuxt UI v3 is out! After 1500+ commits, this major redesign brings improved accessibility, Tailwind CSS support, and full Vue compatibility.",
  date: "2025-03-12",
  image: "https://nuxt.com/assets/blog/nuxt-ui-v3.png",
  class: "w-full",
  "ui.container": "max-w-lg",
};
const demo7 = {
  title: "Introducing Nuxt UI v3",
  description:
    "Nuxt UI v3 is out! After 1500+ commits, this major redesign brings improved accessibility, Tailwind CSS support, and full Vue compatibility.",
  date: "2025-03-12",
  image: "https://nuxt.com/assets/blog/nuxt-ui-v3.png",
  authors: [
    {
      name: "Benjamin Canac",
      description: "@benjamincanac",
      avatar: { src: "https://github.com/benjamincanac.png", loading: "lazy" },
      to: "https://x.com/benjamincanac",
      target: "_blank",
    },
    {
      name: "Sebastien Chopin",
      description: "@atinux",
      avatar: { src: "https://github.com/atinux.png", loading: "lazy" },
      to: "https://x.com/atinux",
      target: "_blank",
    },
    {
      name: "Hugo Richard",
      description: "@hugorcd",
      avatar: { src: "https://github.com/hugorcd.png", loading: "lazy" },
      to: "https://x.com/hugorcd",
      target: "_blank",
    },
  ],
  class: "w-full",
  "ui.container": "max-w-lg",
};
const demo8 = {
  title: "Introducing Nuxt UI v3",
  description:
    "Nuxt UI v3 is out! After 1500+ commits, this major redesign brings improved accessibility, Tailwind CSS support, and full Vue compatibility.",
  date: "2025-03-12",
  image: "https://nuxt.com/assets/blog/nuxt-ui-v3.png",
  to: "https://nuxt.com/blog/nuxt-ui-v3",
  target: "_blank",
  class: "w-full",
  "ui.container": "max-w-lg",
};
const demo9 = {
  title: "Introducing Nuxt UI v3",
  description:
    "Nuxt UI v3 is out! After 1500+ commits, this major redesign brings improved accessibility, Tailwind CSS support, and full Vue compatibility.",
  date: "2025-03-12",
  image: "https://nuxt.com/assets/blog/nuxt-ui-v3.png",
  indicator: false,
  class: "w-full",
  "ui.container": "max-w-lg",
};
</script>
<template>
  <DocsPage slug="changelog-version">
    <DocsSection title="Usage">
      <DocsDemo>
        <UChangelogVersion
          title="Introducing Nuxt UI v3"
          description="Nuxt UI v3 is out! After 1500+ commits, this major redesign brings improved accessibility, Tailwind CSS support, and full Vue compatibility."
          image="https://nuxt.com/assets/blog/nuxt-ui-v3.png"
          date="2025-03-12"
          :authors="
            [
              {
                name: 'Benjamin Canac',
                description: '@benjamincanac',
                avatar: { src: 'https://github.com/benjamincanac.png', loading: 'lazy' },
                to: 'https://x.com/benjamincanac',
                target: '_blank',
              },
              {
                name: 'Sebastien Chopin',
                description: '@atinux',
                avatar: { src: 'https://github.com/atinux.png', loading: 'lazy' },
                to: 'https://x.com/atinux',
                target: '_blank',
              },
              {
                name: 'Hugo Richard',
                description: '@hugorcd',
                avatar: { src: 'https://github.com/hugorcd.png', loading: 'lazy' },
                to: 'https://x.com/hugorcd',
                target: '_blank',
              },
            ] as any
          "
          to="https://nuxt.com/blog/nuxt-ui-v3"
          target="_blank"
          class="w-full"
          ui.container="max-w-lg"
        >
        </UChangelogVersion>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Title">
      <DocsDemo
        theme="changelogVersion"
        :props="demo1"
        :controls="[{ key: 'title', label: 'title' }]"
        v-slot="{ props }"
      >
        <UChangelogVersion v-bind="props"></UChangelogVersion>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Description">
      <DocsDemo
        theme="changelogVersion"
        :props="demo2"
        :controls="[{ key: 'description', label: 'description' }]"
        v-slot="{ props }"
      >
        <UChangelogVersion v-bind="props"></UChangelogVersion>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Date">
      <DocsDemo
        theme="changelogVersion"
        :props="demo3"
        :controls="[{ key: 'date', label: 'date' }]"
        v-slot="{ props }"
      >
        <UChangelogVersion v-bind="props"></UChangelogVersion>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Badge">
      <DocsDemo
        theme="changelogVersion"
        :props="demo4"
        :controls="[{ key: 'badge', label: 'badge' }]"
        v-slot="{ props }"
      >
        <UChangelogVersion v-bind="props"></UChangelogVersion>
      </DocsDemo>
      <DocsDemo theme="changelogVersion" :props="demo5" v-slot="{ props }">
        <UChangelogVersion v-bind="props"></UChangelogVersion>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Image">
      <DocsDemo
        theme="changelogVersion"
        :props="demo6"
        :controls="[{ key: 'image', label: 'image' }]"
        v-slot="{ props }"
      >
        <UChangelogVersion v-bind="props"></UChangelogVersion>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Authors">
      <DocsDemo theme="changelogVersion" :props="demo7" v-slot="{ props }">
        <UChangelogVersion v-bind="props"></UChangelogVersion>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Link">
      <DocsDemo
        theme="changelogVersion"
        :props="demo8"
        :controls="[{ key: 'to', label: 'to' }]"
        v-slot="{ props }"
      >
        <UChangelogVersion v-bind="props"></UChangelogVersion>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Indicator">
      <DocsDemo
        theme="changelogVersion"
        :props="demo9"
        :controls="[{ key: 'indicator', label: 'indicator' }]"
        v-slot="{ props }"
      >
        <UChangelogVersion v-bind="props"></UChangelogVersion>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With body slot">
      <DocsDemo v-slot="{ props }">
        <ChangelogVersionMarkdownExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
