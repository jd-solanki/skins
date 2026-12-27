<script setup lang="ts">
import { templateBlocks } from "~/templates/blocks";

useHead({ title: "Blocks" });
</script>

<template>
  <UPage>
    <UPageHeader
      title="Blocks"
      description="The pages of the official Nuxt UI templates. Pick the look in the header."
    />
    <UPageBody>
      <section
        v-for="{ name, title, pages } in templateBlocks"
        :key="name"
        class="flex flex-col gap-5"
      >
        <h2 class="text-lg font-semibold text-highlighted">{{ title }}</h2>
        <UPageGrid class="gap-4">
          <UPageCard
            v-for="page in pages"
            :key="page.path"
            :title="page.title"
            :description="page.path"
            :to="`/docs${page.path}`"
          />
        </UPageGrid>
      </section>
    </UPageBody>
  </UPage>
</template>
