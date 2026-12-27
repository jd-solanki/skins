<script setup lang="ts">
import { catalog, shadcnOnly } from "@skins/catalog";
</script>

<template>
  <div class="flex max-w-3xl flex-col gap-10">
    <header>
      <h1 class="text-2xl font-semibold">Parity pages</h1>
      <p class="text-sm text-muted">
        The examples of the shadcn/ui docs, built with Nuxt UI. The parity tool compares them with
        the real ones in the reference app.
      </p>
      <NuxtLink to="/parity/blocks" class="text-sm underline">Blocks</NuxtLink>
    </header>
    <section>
      <h2 class="mb-4 font-medium">Component pages</h2>
      <ul class="columns-3 text-sm">
        <li v-for="{ slug, shadcn } in catalog" :key="slug">
          <NuxtLink :to="`/parity/components/${slug}`">{{ shadcn }}</NuxtLink>
        </li>
      </ul>
    </section>
    <section>
      <h2 class="mb-4 font-medium">Without a counterpart in Nuxt UI</h2>
      <ul class="flex flex-col gap-1 text-sm">
        <li v-for="{ name, reason } in shadcnOnly" :key="name">
          {{ name }}: <span class="text-muted">{{ reason }}</span>
        </li>
      </ul>
    </section>
  </div>
</template>
