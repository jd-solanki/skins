<script setup lang="ts">
const sizes = ["xs", "sm", "md", "lg"] as const;
</script>

<template>
  <ComponentPage slug="button">
    <Example name="Default">
      <UButton label="Button" />
    </Example>
    <Example name="Outline">
      <UButton color="neutral" variant="outline" label="Outline" />
    </Example>
    <Example name="Secondary">
      <UButton color="neutral" variant="soft" label="Secondary" />
    </Example>
    <Example name="Ghost">
      <UButton color="neutral" variant="ghost" label="Ghost" />
    </Example>
    <Example name="Destructive">
      <UButton color="error" variant="soft" label="Destructive" />
    </Example>
    <Example name="Link">
      <UButton variant="link" label="Link" />
    </Example>
    <Example name="Size">
      <div class="flex flex-wrap items-start gap-2">
        <UButton size="xs" color="neutral" variant="outline" label="Extra Small" />
        <UButton size="sm" color="neutral" variant="outline" label="Small" />
        <UButton color="neutral" variant="outline" label="Default" />
        <UButton size="lg" color="neutral" variant="outline" label="Large" />
      </div>
    </Example>
    <Example name="Icon">
      <div class="flex flex-wrap items-start gap-2">
        <UButton
          v-for="size in sizes"
          :key="size"
          :size="size"
          color="neutral"
          variant="outline"
          icon="i-lucide-arrow-up-right"
          aria-label="Submit"
        />
      </div>
    </Example>
    <Example name="With Icon">
      <div class="flex flex-wrap items-start gap-2">
        <UButton color="neutral" variant="outline" icon="i-lucide-git-branch" label="New Branch" />
        <UButton color="neutral" variant="outline" trailing-icon="i-lucide-git-fork" label="Fork" />
      </div>
    </Example>
    <Example name="With Icon Sizes">
      <div class="flex flex-wrap items-start gap-2">
        <UButton
          v-for="size in sizes"
          :key="size"
          :size="size"
          icon="i-lucide-git-branch"
          label="New Branch"
        />
      </div>
    </Example>
    <Example name="Rounded">
      <UButton
        color="neutral"
        variant="outline"
        icon="i-lucide-arrow-up"
        class="rounded-full"
        aria-label="Submit"
      />
    </Example>
    <Example name="Spinner">
      <div class="flex flex-wrap items-start gap-2">
        <UButton color="neutral" variant="outline" loading label="Generating" />
        <UButton color="neutral" variant="soft" loading trailing label="Downloading" />
      </div>
    </Example>
    <Example name="Disabled">
      <div class="flex flex-wrap items-start gap-2">
        <UButton disabled label="Default" />
        <UButton color="neutral" variant="outline" disabled label="Outline" />
        <UButton color="neutral" variant="soft" disabled label="Secondary" />
        <UButton color="neutral" variant="ghost" disabled label="Ghost" />
        <UButton color="error" variant="soft" disabled label="Destructive" />
        <UButton variant="link" disabled label="Link" />
      </div>
    </Example>
    <Example name="As Link">
      <UButton to="#login" label="Login" />
    </Example>
  </ComponentPage>
</template>
