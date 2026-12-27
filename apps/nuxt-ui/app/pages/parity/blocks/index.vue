<script setup lang="ts">
import { blockCategories, blocks } from "@skins/catalog";
</script>

<template>
  <div class="flex flex-col gap-16">
    <header>
      <h1 class="text-2xl font-semibold">Blocks</h1>
      <p class="text-sm text-muted">
        The blocks of
        <a class="underline" href="https://ui.shadcn.com/blocks" target="_blank" rel="noreferrer"
          >ui.shadcn.com/blocks</a
        >, built with Nuxt UI.
      </p>
    </header>
    <section
      v-for="category in blockCategories"
      :id="category"
      :key="category"
      class="flex scroll-mt-20 flex-col gap-10"
    >
      <h2 class="text-lg font-medium">{{ category }}</h2>
      <article
        v-for="{ slug, description } in blocks.filter((block) => block.category === category)"
        :id="slug"
        :key="slug"
        class="flex scroll-mt-20 flex-col gap-3"
      >
        <h3 class="text-sm font-medium">
          <a :href="`/parity/blocks/${slug}`" target="_blank" rel="noreferrer">{{ slug }}</a>
          <span class="font-normal text-muted">{{ ` ${description}` }}</span>
        </h3>
        <LiveFrame
          :src="`/parity/blocks/${slug}`"
          :title="slug"
          class="h-[800px] w-full overflow-hidden rounded-xl border border-default bg-muted"
        />
      </article>
    </section>
  </div>
</template>
