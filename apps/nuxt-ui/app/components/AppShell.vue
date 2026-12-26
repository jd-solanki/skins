<script setup lang="ts">
import { catalog } from "@skins/catalog";

const isolated = useIsolatedExample();
const colorMode = useColorMode();
const route = useRoute();

// A block is a whole page of its own.
const isBlock = computed(() => /^\/blocks\/./.test(route.path));

function toggleDarkMode() {
  colorMode.preference = colorMode.value === "dark" ? "light" : "dark";
}
</script>

<template>
  <div v-if="isBlock" :data-example="route.path.replace('/blocks/', '')">
    <slot />
  </div>
  <main v-else-if="isolated !== null" class="p-10">
    <slot />
  </main>
  <div v-else class="min-h-svh">
    <header
      class="sticky top-0 z-40 flex h-14 items-center gap-6 border-b border-default bg-default px-6 text-sm"
    >
      <NuxtLink to="/" class="font-medium">
        Skinned app <span class="font-normal text-muted">Nuxt UI, shadcn skin</span>
      </NuxtLink>
      <nav class="flex gap-4">
        <ShellLink to="/components">Components</ShellLink>
        <ShellLink to="/blocks">Blocks</ShellLink>
      </nav>
      <button type="button" class="ml-auto text-muted hover:text-default" @click="toggleDarkMode">
        Toggle dark mode
      </button>
    </header>
    <div class="flex">
      <nav
        v-if="route.path !== '/blocks'"
        class="sticky top-14 flex h-[calc(100svh-3.5rem)] w-56 shrink-0 flex-col gap-1 overflow-y-auto border-r border-default p-4 text-sm"
      >
        <ShellLink v-for="{ slug, shadcn } in catalog" :key="slug" :to="`/components/${slug}`">
          {{ shadcn }}
        </ShellLink>
      </nav>
      <main class="min-w-0 flex-1 p-10">
        <slot />
      </main>
    </div>
  </div>
</template>
