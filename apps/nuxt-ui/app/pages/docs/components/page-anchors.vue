<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
const demo1 = {
  links: [
    { label: "Documentation", icon: "i-lucide-book-open", to: "/docs/getting-started" },
    { label: "Components", icon: "i-lucide-box", to: "/docs/components" },
    {
      label: "Figma Kit",
      icon: "i-simple-icons-figma",
      to: "https://go.nuxt.com/figma-ui",
      target: "_blank",
    },
    {
      label: "Releases",
      icon: "i-simple-icons-github",
      to: "https://github.com/nuxt/ui/releases",
      target: "_blank",
    },
  ],
};
const demo2 = {
  links: [
    { label: "Documentation", icon: "i-lucide-book-open", to: "/docs/getting-started" },
    { label: "Components", icon: "i-lucide-box", to: "/docs/components" },
    {
      label: "Figma Kit",
      icon: "i-simple-icons-figma",
      to: "https://go.nuxt.com/figma-ui",
      target: "_blank",
    },
    {
      label: "Releases",
      icon: "i-simple-icons-github",
      to: "https://github.com/nuxt/ui/releases",
      target: "_blank",
    },
  ],
};
</script>
<template>
  <DocsPage slug="page-anchors">
    <DocsSection title="Usage">
      <DocsDemo theme="pageAnchors" :props="demo1" v-slot="{ props }">
        <UPageAnchors v-bind="props"></UPageAnchors>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Links">
      <DocsDemo theme="pageAnchors" :props="demo2" v-slot="{ props }">
        <UPageAnchors v-bind="props"></UPageAnchors>
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
