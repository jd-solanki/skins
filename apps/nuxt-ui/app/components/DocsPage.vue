<script setup lang="ts">
import { nuxtUiVersion } from "~/docs/navigation";

const { slug } = defineProps<{ slug: string }>();

const component = findNuxtUiComponent(slug);
const links = component.sections.map((title) => ({ id: toAnchor(title), depth: 2, text: title }));

useHead({ title: component.name });
</script>

<template>
  <UPage>
    <UPageHeader
      :title="component.name"
      :description="component.description"
      :links="[
        {
          label: `Nuxt UI ${nuxtUiVersion} docs`,
          to: `https://ui.nuxt.com/docs/components/${slug}`,
          target: '_blank',
          color: 'neutral',
          variant: 'outline',
        },
      ]"
    />
    <UPageBody>
      <slot />
    </UPageBody>

    <template #right>
      <UContentToc :links="links" highlight />
    </template>
  </UPage>
</template>
