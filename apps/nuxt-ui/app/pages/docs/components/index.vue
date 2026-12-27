<script setup lang="ts">
import { componentGroups } from "~/docs/navigation";

useHead({ title: "Components" });
</script>

<template>
  <UPage>
    <UPageHeader
      title="Components"
      description="Every component of Nuxt UI, with the demos of its own docs. Pick the look in the header."
    />
    <UPageBody>
      <section
        v-for="{ title, components } in componentGroups"
        :key="title"
        class="flex flex-col gap-5"
      >
        <h2 class="text-lg font-semibold text-highlighted">{{ title }}</h2>
        <UPageGrid class="gap-4">
          <UPageCard
            v-for="{ slug, name, description } in components"
            :key="slug"
            :title="name"
            :description="description"
            :to="toComponentPath(slug)"
          />
        </UPageGrid>
      </section>
    </UPageBody>
  </UPage>
</template>
