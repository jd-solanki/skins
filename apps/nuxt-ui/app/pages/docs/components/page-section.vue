<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
const demo1 = { title: "Beautiful Vue UI components" };
const demo2 = {
  title: "Beautiful Vue UI components",
  description:
    "Nuxt UI provides a comprehensive suite of components and utilities to help you build beautiful and accessible web applications with Vue and Nuxt.",
};
const demo3 = {
  title: "Beautiful Vue UI components",
  description:
    "Nuxt UI provides a comprehensive suite of components and utilities to help you build beautiful and accessible web applications with Vue and Nuxt.",
  headline: "Features",
};
const demo4 = {
  title: "Beautiful Vue UI components",
  description:
    "Nuxt UI provides a comprehensive suite of components and utilities to help you build beautiful and accessible web applications with Vue and Nuxt.",
  icon: "i-lucide-rocket",
};
const demo5 = {
  title: "Beautiful Vue UI components",
  description:
    "Nuxt UI provides a comprehensive suite of components and utilities to help you build beautiful and accessible web applications with Vue and Nuxt.",
  features: [
    {
      title: "Icons",
      description: "Nuxt UI integrates with Nuxt Icon to access over 200,000+ icons from Iconify.",
      icon: "i-lucide-smile",
      to: "/docs/getting-started/integrations/icons",
    },
    {
      title: "Fonts",
      description: "Nuxt UI integrates with Nuxt Fonts to provide plug-and-play font optimization.",
      icon: "i-lucide-a-large-small",
      to: "/docs/getting-started/integrations/fonts",
    },
    {
      title: "Color Mode",
      description: "Nuxt UI integrates with Nuxt Color Mode to switch between light and dark.",
      icon: "i-lucide-sun-moon",
      to: "/docs/getting-started/integrations/color-mode",
    },
  ],
};
const demo6 = {
  title: "Beautiful Vue UI components",
  description:
    "Nuxt UI provides a comprehensive suite of components and utilities to help you build beautiful and accessible web applications with Vue and Nuxt.",
  links: [
    {
      label: "Get started",
      to: "/docs/getting-started",
      icon: "i-lucide-square-play",
      color: "neutral",
    },
    {
      label: "Explore components",
      to: "/docs/components/app",
      color: "neutral",
      variant: "subtle",
      trailingIcon: "i-lucide-arrow-right",
    },
  ],
};
const demo7 = {
  title: "Beautiful Vue UI components",
  description:
    "Nuxt UI provides a comprehensive suite of components and utilities to help you build beautiful and accessible web applications with Vue and Nuxt.",
  icon: "i-lucide-rocket",
  orientation: "horizontal",
  features: [
    {
      title: "Icons",
      description: "Nuxt UI integrates with Nuxt Icon to access over 200,000+ icons from Iconify.",
      icon: "i-lucide-smile",
      to: "/docs/getting-started/integrations/icons",
    },
    {
      title: "Fonts",
      description: "Nuxt UI integrates with Nuxt Fonts to provide plug-and-play font optimization.",
      icon: "i-lucide-a-large-small",
      to: "/docs/getting-started/integrations/fonts",
    },
    {
      title: "Color Mode",
      description: "Nuxt UI integrates with Nuxt Color Mode to switch between light and dark.",
      icon: "i-lucide-sun-moon",
      to: "/docs/getting-started/integrations/color-mode",
    },
  ],
  links: [
    {
      label: "Explore components",
      to: "/docs/components/app",
      color: "neutral",
      variant: "subtle",
      trailingIcon: "i-lucide-arrow-right",
    },
  ],
};
const demo8 = {
  title: "Beautiful Vue UI components",
  description:
    "Nuxt UI provides a comprehensive suite of components and utilities to help you build beautiful and accessible web applications with Vue and Nuxt.",
  icon: "i-lucide-rocket",
  orientation: "horizontal",
  reverse: true,
  features: [
    {
      title: "Icons",
      description: "Nuxt UI integrates with Nuxt Icon to access over 200,000+ icons from Iconify.",
      icon: "i-lucide-smile",
      to: "/docs/getting-started/integrations/icons",
    },
    {
      title: "Fonts",
      description: "Nuxt UI integrates with Nuxt Fonts to provide plug-and-play font optimization.",
      icon: "i-lucide-a-large-small",
      to: "/docs/getting-started/integrations/fonts",
    },
    {
      title: "Color Mode",
      description: "Nuxt UI integrates with Nuxt Color Mode to switch between light and dark.",
      icon: "i-lucide-sun-moon",
      to: "/docs/getting-started/integrations/color-mode",
    },
  ],
  links: [
    {
      label: "Explore components",
      to: "/docs/components/app",
      color: "neutral",
      variant: "subtle",
      trailingIcon: "i-lucide-arrow-right",
    },
  ],
};
</script>
<template>
  <DocsPage slug="page-section">
    <DocsSection title="Usage">
      <DocsDemo>
        <UPageSection
          title="Beautiful Vue UI components"
          description="Nuxt UI provides a comprehensive suite of components and utilities to help you build beautiful and accessible web applications with Vue and Nuxt."
          headline="Features"
          :features="
            [
              {
                title: 'Icons',
                description:
                  'Nuxt UI integrates with Nuxt Icon to access over 200,000+ icons from Iconify.',
                icon: 'i-lucide-smile',
                to: '/docs/getting-started/integrations/icons',
              },
              {
                title: 'Fonts',
                description:
                  'Nuxt UI integrates with Nuxt Fonts to provide plug-and-play font optimization.',
                icon: 'i-lucide-a-large-small',
                to: '/docs/getting-started/integrations/fonts',
              },
              {
                title: 'Color Mode',
                description:
                  'Nuxt UI integrates with Nuxt Color Mode to switch between light and dark.',
                icon: 'i-lucide-sun-moon',
                to: '/docs/getting-started/integrations/color-mode',
              },
            ] as any
          "
        >
        </UPageSection>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Title">
      <DocsDemo
        theme="pageSection"
        :props="demo1"
        :controls="[{ key: 'title', label: 'title' }]"
        v-slot="{ props }"
      >
        <UPageSection v-bind="props"></UPageSection>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Description">
      <DocsDemo
        theme="pageSection"
        :props="demo2"
        :controls="[{ key: 'description', label: 'description' }]"
        v-slot="{ props }"
      >
        <UPageSection v-bind="props"></UPageSection>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Headline">
      <DocsDemo
        theme="pageSection"
        :props="demo3"
        :controls="[{ key: 'headline', label: 'headline' }]"
        v-slot="{ props }"
      >
        <UPageSection v-bind="props"></UPageSection>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Icon">
      <DocsDemo
        theme="pageSection"
        :props="demo4"
        :controls="[{ key: 'icon', label: 'icon' }]"
        v-slot="{ props }"
      >
        <UPageSection v-bind="props"></UPageSection>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Features">
      <DocsDemo theme="pageSection" :props="demo5" v-slot="{ props }">
        <UPageSection v-bind="props"></UPageSection>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Links">
      <DocsDemo theme="pageSection" :props="demo6" v-slot="{ props }">
        <UPageSection v-bind="props"></UPageSection>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Orientation">
      <DocsDemo
        theme="pageSection"
        :props="demo7"
        :controls="[{ key: 'orientation', label: 'orientation' }]"
        v-slot="{ props }"
      >
        <UPageSection v-bind="props"
          ><img
            src="https://picsum.photos/704/1294"
            width="352"
            height="647"
            alt="Illustration"
            class="w-full rounded-lg"
            loading="lazy"
        /></UPageSection>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Reverse">
      <DocsDemo
        theme="pageSection"
        :props="demo8"
        :controls="[
          { key: 'orientation', label: 'orientation' },
          { key: 'reverse', label: 'reverse' },
        ]"
        v-slot="{ props }"
      >
        <UPageSection v-bind="props"
          ><img
            src="https://picsum.photos/704/1294"
            width="352"
            height="647"
            alt="Illustration"
            class="w-full rounded-lg"
            loading="lazy"
        /></UPageSection>
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
