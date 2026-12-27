<script setup lang="ts">
import { templateBlocks } from "~/templates/blocks";

const { path } = useRoute();

const [found] = templateBlocks.flatMap(({ title, source, pages }) =>
  pages
    .filter((page) => `/docs${page.path}` === path)
    .map((page) => ({ ...page, source, template: title })),
);
if (!found) throw createError({ status: 404, statusText: "Block not found" });
const block = found;

useHead({ title: `${block.template}: ${block.title}` });
</script>

<template>
  <UPage>
    <UPageHeader
      :headline="block.template"
      :title="block.title"
      :links="[
        {
          label: 'Open as a page',
          to: block.path,
          target: '_blank',
          color: 'neutral',
          variant: 'outline',
        },
        {
          label: 'Source',
          to: block.source,
          target: '_blank',
          color: 'neutral',
          variant: 'outline',
        },
      ]"
    />
    <UPageBody>
      <LiveFrame
        :src="block.path"
        :title="block.title"
        class="h-[800px] overflow-hidden rounded-xl border border-default bg-muted"
      />
    </UPageBody>
  </UPage>
</template>
