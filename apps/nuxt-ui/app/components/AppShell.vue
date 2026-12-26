<script setup lang="ts">
import { catalog } from "@skins/catalog";

const isolated = useIsolatedExample();
const colorMode = useColorMode();

function toggleDarkMode() {
  colorMode.preference = colorMode.value === "dark" ? "light" : "dark";
}
</script>

<template>
  <main v-if="isolated !== null" class="p-10">
    <slot />
  </main>
  <div v-else class="flex min-h-svh">
    <nav
      class="sticky top-0 flex h-svh w-56 shrink-0 flex-col gap-1 overflow-y-auto border-r border-default p-4 text-sm"
    >
      <NuxtLink to="/" class="mb-3 font-medium">
        Skinned app
        <span class="block text-xs font-normal text-muted">Nuxt UI, shadcn skin</span>
      </NuxtLink>
      <NuxtLink
        v-for="{ slug, shadcn } in catalog"
        :key="slug"
        :to="`/components/${slug}`"
        class="text-muted hover:text-default"
        active-class="font-medium text-default"
      >
        {{ shadcn }}
      </NuxtLink>
    </nav>
    <main class="min-w-0 flex-1 p-10">
      <button
        type="button"
        class="absolute top-4 right-6 text-xs text-muted"
        @click="toggleDarkMode"
      >
        Toggle dark mode
      </button>
      <slot />
    </main>
  </div>
</template>
