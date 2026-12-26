<script setup lang="ts">
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
</script>

<template>
  <ComponentPage slug="input">
    <Example name="Default">
      <UInput placeholder="Enter text" />
    </Example>
    <Example name="With Value">
      <UInput default-value="shadcn" aria-label="Username" />
    </Example>
    <Example name="Password">
      <UInput type="password" default-value="secret" aria-label="Password" />
    </Example>
    <Example name="File">
      <UInput type="file" aria-label="Picture" />
    </Example>
    <Example name="Width">
      <UInput class="max-w-48" placeholder="Search..." />
    </Example>
    <Example name="Disabled">
      <div class="flex flex-col gap-2">
        <UInput placeholder="Email" disabled />
        <UInput default-value="m@example.com" aria-label="Email" disabled />
      </div>
    </Example>
    <Example name="Invalid">
      <div class="flex flex-col gap-2">
        <UInput placeholder="Error" color="error" highlight />
        <UInput default-value="m@example" aria-label="Email" color="error" highlight />
      </div>
    </Example>
    <Example
      name="With Icon"
      no-counterpart="shadcn/ui's Input takes no icon. Its Input Group, a separate component, adds one."
    >
      <div class="flex flex-col gap-2">
        <UInput icon="i-lucide-search" placeholder="Search..." />
        <UInput trailing-icon="i-lucide-at-sign" placeholder="Username" />
      </div>
    </Example>
    <Example name="Size" no-counterpart="shadcn/ui's Input has one size, Nuxt UI's md.">
      <div class="flex flex-col gap-2">
        <UInput v-for="size in sizes" :key="size" :size="size" :placeholder="size" />
      </div>
    </Example>
  </ComponentPage>
</template>
