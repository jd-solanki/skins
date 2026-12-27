<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
const demo1 = { title: "Ultimate Vue UI library" };
const demo2 = {
  title: "Ultimate Vue UI library",
  description:
    "A Nuxt/Vue-integrated UI library providing a rich set of fully-styled, accessible and highly customizable components for building modern web applications.",
};
const demo3 = {
  title: "Ultimate Vue UI library",
  description:
    "A Nuxt/Vue-integrated UI library providing a rich set of fully-styled, accessible and highly customizable components for building modern web applications.",
  headline: "New release",
};
const demo4 = {
  title: "Ultimate Vue UI library",
  description:
    "A Nuxt/Vue-integrated UI library providing a rich set of fully-styled, accessible and highly customizable components for building modern web applications.",
  links: [
    { label: "Get started", to: "/docs/getting-started", icon: "i-lucide-square-play" },
    {
      label: "Learn more",
      to: "/docs/getting-started/theme/design-system",
      color: "neutral",
      variant: "subtle",
      trailingIcon: "i-lucide-arrow-right",
    },
  ],
};
const demo5 = {
  title: "Ultimate Vue UI library",
  description:
    "A Nuxt/Vue-integrated UI library providing a rich set of fully-styled, accessible and highly customizable components for building modern web applications.",
  headline: "New release",
  orientation: "horizontal",
  links: [
    { label: "Get started", to: "/docs/getting-started", icon: "i-lucide-square-play" },
    {
      label: "Learn more",
      to: "/docs/getting-started/theme/design-system",
      color: "neutral",
      variant: "subtle",
      trailingIcon: "i-lucide-arrow-right",
    },
  ],
};
const demo6 = {
  title: "Ultimate Vue UI library",
  description:
    "A Nuxt/Vue-integrated UI library providing a rich set of fully-styled, accessible and highly customizable components for building modern web applications.",
  headline: "New release",
  orientation: "horizontal",
  reverse: true,
  links: [
    { label: "Get started", to: "/docs/getting-started", icon: "i-lucide-square-play" },
    {
      label: "Learn more",
      to: "/docs/getting-started/theme/design-system",
      color: "neutral",
      variant: "subtle",
      trailingIcon: "i-lucide-arrow-right",
    },
  ],
};
</script>
<template>
  <DocsPage slug="page-hero">
    <DocsSection title="Usage">
      <DocsDemo>
        <UPageHero
          title="Ultimate Vue UI library"
          description="A Nuxt/Vue-integrated UI library providing a rich set of fully-styled, accessible and highly customizable components for building modern web applications."
        >
          <UPageCard variant="subtle" class="rounded-lg">
            <img
              src="/blocks/image4.png"
              alt="App screenshot"
              width="960"
              height="540"
              class="rounded-sm shadow-2xl ring ring-default"
            />
          </UPageCard>
        </UPageHero>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Title">
      <DocsDemo
        theme="pageHero"
        :props="demo1"
        :controls="[{ key: 'title', label: 'title' }]"
        v-slot="{ props }"
      >
        <UPageHero v-bind="props"></UPageHero>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Description">
      <DocsDemo
        theme="pageHero"
        :props="demo2"
        :controls="[{ key: 'description', label: 'description' }]"
        v-slot="{ props }"
      >
        <UPageHero v-bind="props"></UPageHero>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Headline">
      <DocsDemo
        theme="pageHero"
        :props="demo3"
        :controls="[{ key: 'headline', label: 'headline' }]"
        v-slot="{ props }"
      >
        <UPageHero v-bind="props"></UPageHero>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Links">
      <DocsDemo theme="pageHero" :props="demo4" v-slot="{ props }">
        <UPageHero v-bind="props"></UPageHero>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Orientation">
      <DocsDemo
        theme="pageHero"
        :props="demo5"
        :controls="[{ key: 'orientation', label: 'orientation' }]"
        v-slot="{ props }"
      >
        <UPageHero v-bind="props"
          ><img
            src="/blocks/image4.png"
            alt="App screenshot"
            class="rounded-lg shadow-2xl ring ring-default"
        /></UPageHero>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Reverse">
      <DocsDemo
        theme="pageHero"
        :props="demo6"
        :controls="[
          { key: 'orientation', label: 'orientation' },
          { key: 'reverse', label: 'reverse' },
        ]"
        v-slot="{ props }"
      >
        <UPageHero v-bind="props"
          ><img
            src="/blocks/image4.png"
            alt="App screenshot"
            class="rounded-lg shadow-2xl ring ring-default"
        /></UPageHero>
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
