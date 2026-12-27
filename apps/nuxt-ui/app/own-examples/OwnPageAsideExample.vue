<script setup lang="ts">
const links = ["Introduction", "Installation", "Theming"].map((label, index) => ({
  label,
  active: index === 0,
}));
</script>

<template>
  <UContainer>
    <UPage>
      <template #left>
        <UPageAside>
          <template #top>
            <UInput placeholder="Search..." icon="i-lucide-search" class="w-full" />
          </template>
          <UPageAnchors :links="links" />
        </UPageAside>
      </template>
      <Placeholder class="mt-8 h-64" />
    </UPage>
  </UContainer>
</template>
