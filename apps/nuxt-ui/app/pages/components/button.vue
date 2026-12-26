<script setup lang="ts">
import ButtonGroupDemo from "~/examples/button-group/Demo.vue";

const sizes = ["xs", "sm", "md", "lg"] as const;
</script>

<template>
  <ComponentPage slug="button">
    <Example name="Demo" docs="button-demo">
      <div class="flex flex-wrap items-center gap-2 md:flex-row">
        <UButton color="neutral" variant="outline" label="Button" />
        <UButton color="neutral" variant="outline" icon="i-lucide-arrow-up" aria-label="Submit" />
      </div>
    </Example>
    <Example name="Size" docs="button-size">
      <div class="flex flex-col items-start gap-8 sm:flex-row">
        <div class="flex items-start gap-2">
          <UButton size="xs" color="neutral" variant="outline" label="Extra Small" />
          <UButton
            size="xs"
            color="neutral"
            variant="outline"
            icon="i-lucide-arrow-up-right"
            aria-label="Submit"
          />
        </div>
        <div class="flex items-start gap-2">
          <UButton size="sm" color="neutral" variant="outline" label="Small" />
          <UButton
            size="sm"
            color="neutral"
            variant="outline"
            icon="i-lucide-arrow-up-right"
            aria-label="Submit"
          />
        </div>
        <div class="flex items-start gap-2">
          <UButton color="neutral" variant="outline" label="Default" />
          <UButton
            color="neutral"
            variant="outline"
            icon="i-lucide-arrow-up-right"
            aria-label="Submit"
          />
        </div>
        <div class="flex items-start gap-2">
          <UButton size="lg" color="neutral" variant="outline" label="Large" />
          <UButton
            size="lg"
            color="neutral"
            variant="outline"
            icon="i-lucide-arrow-up-right"
            aria-label="Submit"
          />
        </div>
      </div>
    </Example>
    <Example name="Default" docs="button-default">
      <UButton label="Button" />
    </Example>
    <Example name="Outline" docs="button-outline">
      <UButton color="neutral" variant="outline" label="Outline" />
    </Example>
    <Example name="Secondary" docs="button-secondary">
      <UButton color="neutral" variant="soft" label="Secondary" />
    </Example>
    <Example name="Ghost" docs="button-ghost">
      <UButton color="neutral" variant="ghost" label="Ghost" />
    </Example>
    <Example name="Destructive" docs="button-destructive">
      <UButton color="error" variant="soft" label="Destructive" />
    </Example>
    <Example name="Link" docs="button-link">
      <UButton variant="link" label="Link" />
    </Example>
    <Example name="Icon" docs="button-icon">
      <UButton color="neutral" variant="outline" icon="i-lucide-circle-fading-arrow-up" />
    </Example>
    <Example name="With Icon" docs="button-with-icon">
      <div class="flex gap-2">
        <UButton color="neutral" variant="outline" icon="i-tabler-git-branch" label="New Branch" />
        <UButton color="neutral" variant="outline" trailing-icon="i-tabler-git-fork" label="Fork" />
      </div>
    </Example>
    <Example name="Rounded" docs="button-rounded">
      <div class="flex gap-2">
        <UButton class="rounded-full" label="Get Started" />
        <UButton color="neutral" variant="outline" icon="i-lucide-arrow-up" class="rounded-full" />
      </div>
    </Example>
    <Example name="Spinner" docs="button-spinner">
      <div class="flex gap-2">
        <UButton color="neutral" variant="outline" loading label="Generating" />
        <UButton color="neutral" variant="soft" loading trailing label="Downloading" />
      </div>
    </Example>
    <Example name="Group Demo" docs="button-group-demo">
      <ButtonGroupDemo />
    </Example>
    <Example name="As Link" docs="button-render">
      <UButton to="#" size="sm" color="neutral" variant="soft" label="Login" />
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
  </ComponentPage>
</template>
