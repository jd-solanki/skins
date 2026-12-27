<template>
  <form>
    <label for="search" class="sr-only">Search</label>
    <UInput
      id="search"
      icon="i-lucide-search"
      placeholder="Type to search..."
      class="w-full"
      :ui="{ base: 'ps-1', leadingIcon: 'text-foreground opacity-50' }"
    />
  </form>
</template>
