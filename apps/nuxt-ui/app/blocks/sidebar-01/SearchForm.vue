<template>
  <form>
    <div class="relative flex w-full min-w-0 flex-col px-2">
      <div class="relative w-full text-sm">
        <label for="search" class="sr-only">Search</label>
        <UInput id="search" placeholder="Search the docs..." :ui="{ base: 'ps-8' }" />
        <UIcon
          name="i-lucide-search"
          class="pointer-events-none absolute top-1/2 left-2 size-4 -translate-y-1/2 opacity-50 select-none"
        />
      </div>
    </div>
  </form>
</template>
