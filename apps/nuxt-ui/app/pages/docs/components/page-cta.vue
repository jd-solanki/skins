<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
const demo1 = { title: "Trusted and supported by our amazing community" };
const demo2 = {
  title: "Trusted and supported by our amazing community",
  description:
    "We've built a strong, lasting partnership. Their trust is our driving force, propelling us towards shared success.",
};
const demo3 = {
  title: "Trusted and supported by our amazing community",
  description:
    "We've built a strong, lasting partnership. Their trust is our driving force, propelling us towards shared success.",
  links: [
    { label: "Get started", color: "neutral" },
    {
      label: "Learn more",
      color: "neutral",
      variant: "subtle",
      trailingIcon: "i-lucide-arrow-right",
    },
  ],
};
const demo4 = {
  title: "Trusted and supported by our amazing community",
  description:
    "We've built a strong, lasting partnership. Their trust is our driving force, propelling us towards shared success.",
  variant: "soft",
  links: [
    { label: "Get started", color: "neutral" },
    {
      label: "Learn more",
      color: "neutral",
      variant: "subtle",
      trailingIcon: "i-lucide-arrow-right",
    },
  ],
};
const demo5 = {
  title: "Trusted and supported by our amazing community",
  description:
    "We've built a strong, lasting partnership. Their trust is our driving force, propelling us towards shared success.",
  orientation: "horizontal",
  links: [
    { label: "Get started", color: "neutral" },
    {
      label: "Learn more",
      color: "neutral",
      variant: "subtle",
      trailingIcon: "i-lucide-arrow-right",
    },
  ],
};
const demo6 = {
  title: "Trusted and supported by our amazing community",
  description:
    "We've built a strong, lasting partnership. Their trust is our driving force, propelling us towards shared success.",
  orientation: "horizontal",
  reverse: true,
  links: [
    { label: "Get started", color: "neutral" },
    {
      label: "Learn more",
      color: "neutral",
      variant: "subtle",
      trailingIcon: "i-lucide-arrow-right",
    },
  ],
};
</script>
<template>
  <DocsPage slug="page-cta">
    <DocsSection title="Usage">
      <DocsDemo>
        <UPageCTA
          title="Trusted and supported by our amazing community"
          description="Preview the latest Tailwind CSS and get started with Nuxt UI."
          orientation="horizontal"
          :links="
            [
              { label: 'Get started', color: 'neutral' },
              {
                label: 'Learn more',
                color: 'neutral',
                variant: 'subtle',
                trailingIcon: 'i-lucide-arrow-right',
              },
            ] as any
          "
        >
          <img
            src="https://picsum.photos/640/616"
            width="320"
            height="308"
            alt="Illustration"
            class="w-full rounded-lg"
          />
        </UPageCTA>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Title">
      <DocsDemo
        theme="pageCTA"
        :props="demo1"
        :controls="[{ key: 'title', label: 'title' }]"
        v-slot="{ props }"
      >
        <UPageCTA v-bind="props"></UPageCTA>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Description">
      <DocsDemo
        theme="pageCTA"
        :props="demo2"
        :controls="[{ key: 'description', label: 'description' }]"
        v-slot="{ props }"
      >
        <UPageCTA v-bind="props"></UPageCTA>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Links">
      <DocsDemo theme="pageCTA" :props="demo3" v-slot="{ props }">
        <UPageCTA v-bind="props"></UPageCTA>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Variant">
      <DocsDemo
        theme="pageCTA"
        :props="demo4"
        :controls="[{ key: 'variant', label: 'variant' }]"
        v-slot="{ props }"
      >
        <UPageCTA v-bind="props"></UPageCTA>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Orientation">
      <DocsDemo
        theme="pageCTA"
        :props="demo5"
        :controls="[{ key: 'orientation', label: 'orientation' }]"
        v-slot="{ props }"
      >
        <UPageCTA v-bind="props"
          ><img
            src="https://picsum.photos/640/728"
            width="320"
            height="364"
            alt="Illustration"
            class="w-full rounded-lg"
            loading="lazy"
        /></UPageCTA>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Reverse">
      <DocsDemo
        theme="pageCTA"
        :props="demo6"
        :controls="[
          { key: 'orientation', label: 'orientation' },
          { key: 'reverse', label: 'reverse' },
        ]"
        v-slot="{ props }"
      >
        <UPageCTA v-bind="props"
          ><img
            src="https://picsum.photos/640/728"
            width="320"
            height="364"
            alt="Illustration"
            class="w-full rounded-lg"
            loading="lazy"
        /></UPageCTA>
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
