<template>
  <ParityPage slug="badge">
    <ParityExample name="Demo" docs="badge-demo">
      <div class="flex w-full flex-wrap justify-center gap-2">
        <UBadge label="Badge" />
        <UBadge color="neutral" variant="soft" label="Secondary" />
        <UBadge color="error" variant="soft" label="Destructive" />
        <UBadge color="neutral" variant="outline" label="Outline" />
      </div>
    </ParityExample>
    <ParityExample name="Variants" docs="badge-variants">
      <div class="flex flex-wrap gap-2">
        <UBadge label="Default" />
        <UBadge color="neutral" variant="soft" label="Secondary" />
        <UBadge color="error" variant="soft" label="Destructive" />
        <UBadge color="neutral" variant="outline" label="Outline" />
        <UBadge color="neutral" variant="ghost" label="Ghost" />
      </div>
    </ParityExample>
    <ParityExample name="With Icon" docs="badge-icon">
      <div class="flex flex-wrap gap-2">
        <UBadge color="neutral" variant="soft" icon="i-lucide-badge-check" label="Verified" />
        <UBadge
          color="neutral"
          variant="outline"
          trailing-icon="i-lucide-bookmark"
          label="Bookmark"
        />
      </div>
    </ParityExample>
    <ParityExample name="With Spinner" docs="badge-spinner">
      <div class="flex flex-wrap gap-2">
        <UBadge
          color="error"
          variant="soft"
          icon="i-lucide-loader-circle"
          :ui="{ leadingIcon: 'animate-spin' }"
          label="Deleting"
        />
        <UBadge
          color="neutral"
          variant="soft"
          trailing-icon="i-lucide-loader-circle"
          :ui="{ trailingIcon: 'animate-spin' }"
          label="Generating"
        />
      </div>
    </ParityExample>
    <ParityExample name="Link" docs="badge-link">
      <UBadge as="a" href="#link" trailing-icon="i-lucide-arrow-up-right" label="Open Link" />
    </ParityExample>
    <ParityExample name="Custom Colors" docs="badge-colors">
      <div class="flex flex-wrap gap-2">
        <UBadge class="bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300" label="Blue" />
        <UBadge
          class="bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300"
          label="Green"
        />
        <UBadge class="bg-sky-50 text-sky-700 dark:bg-sky-950 dark:text-sky-300" label="Sky" />
        <UBadge
          class="bg-purple-50 text-purple-700 dark:bg-purple-950 dark:text-purple-300"
          label="Purple"
        />
        <UBadge class="bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300" label="Red" />
      </div>
    </ParityExample>
    <ParityExample name="Variants As Links">
      <div class="flex flex-wrap items-start gap-2">
        <UBadge as="a" href="#secondary" color="neutral" variant="soft" label="Secondary" />
        <UBadge as="a" href="#destructive" color="error" variant="soft" label="Destructive" />
        <UBadge as="a" href="#outline" color="neutral" variant="outline" label="Outline" />
        <UBadge as="a" href="#ghost" color="neutral" variant="ghost" label="Ghost" />
        <UBadge as="a" href="#link" variant="link" label="Link" />
      </div>
    </ParityExample>
    <ParityExample name="Invalid">
      <div class="flex flex-wrap items-start gap-2">
        <UBadge aria-invalid="true" label="Default" />
        <UBadge color="neutral" variant="outline" aria-invalid="true" label="Outline" />
      </div>
    </ParityExample>
  </ParityPage>
</template>
