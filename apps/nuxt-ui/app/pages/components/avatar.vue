<script setup lang="ts">
const portrait = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" fill="#8ecae6"/><circle cx="40" cy="32" r="14" fill="#023047"/><circle cx="40" cy="80" r="28" fill="#023047"/></svg>',
)}`;

// Nuxt UI's names for the pixel sizes of shadcn/ui's sm, default and lg.
const sizes = ["xs", "md", "xl"] as const;
</script>

<template>
  <ComponentPage slug="avatar">
    <Example name="Image">
      <UAvatar :src="portrait" alt="Ada Lovelace" />
    </Example>
    <Example name="Fallback">
      <UAvatar alt="Ada Lovelace" />
    </Example>
    <Example name="Size">
      <div class="flex flex-wrap items-center gap-2">
        <UAvatar
          v-for="size in sizes"
          :key="size"
          :size="size"
          :src="portrait"
          alt="Ada Lovelace"
        />
        <UAvatar v-for="size in sizes" :key="size" :size="size" alt="Ada Lovelace" />
      </div>
    </Example>
    <Example name="Badge">
      <div class="flex flex-wrap items-center gap-2">
        <UAvatar
          v-for="size in sizes"
          :key="size"
          :size="size"
          alt="Ada Lovelace"
          :chip="{ position: 'bottom-right' }"
        />
      </div>
    </Example>
    <Example name="Badge with Icon">
      <div class="flex flex-wrap items-center gap-2">
        <UChip v-for="size in sizes" :key="size" position="bottom-right" inset>
          <UAvatar :size="size" alt="Ada Lovelace" />
          <template #content>
            <UIcon name="i-lucide-plus" />
          </template>
        </UChip>
      </div>
    </Example>
    <Example name="Group">
      <div class="flex flex-col items-start gap-4">
        <UAvatarGroup v-for="size in sizes" :key="size" :size="size">
          <UAvatar :src="portrait" alt="Ada Lovelace" />
          <UAvatar alt="Grace Hopper" />
          <UAvatar alt="Katherine Johnson" />
        </UAvatarGroup>
      </div>
    </Example>
    <Example name="Group with Badge">
      <UAvatarGroup>
        <UAvatar alt="Ada Lovelace" :chip="{ position: 'bottom-right' }" />
        <UAvatar alt="Grace Hopper" />
        <UAvatar alt="Katherine Johnson" />
      </UAvatarGroup>
    </Example>
    <Example name="Group Count">
      <div class="flex flex-col items-start gap-4">
        <UAvatarGroup v-for="size in sizes" :key="size" :size="size" :max="2">
          <UAvatar alt="Ada Lovelace" />
          <UAvatar alt="Grace Hopper" />
          <UAvatar alt="Katherine Johnson" />
          <UAvatar alt="Mary Jackson" />
        </UAvatarGroup>
      </div>
    </Example>
    <Example name="Group Count with Icon">
      <div class="flex flex-col items-start gap-4">
        <UAvatarGroup v-for="size in sizes" :key="size" :size="size">
          <UAvatar alt="Ada Lovelace" />
          <UAvatar alt="Grace Hopper" />
          <UAvatar icon="i-lucide-plus" />
        </UAvatarGroup>
      </div>
    </Example>
  </ComponentPage>
</template>
