<template>
  <ComponentPage slug="badge">
    <Example name="Default">
      <UBadge label="Badge" />
    </Example>
    <Example name="Secondary">
      <UBadge color="neutral" variant="soft" label="Secondary" />
    </Example>
    <Example name="Destructive">
      <UBadge color="error" variant="soft" label="Destructive" />
    </Example>
    <Example name="Outline">
      <UBadge color="neutral" variant="outline" label="Outline" />
    </Example>
    <Example name="Ghost">
      <UBadge color="neutral" variant="ghost" label="Ghost" />
    </Example>
    <Example name="Link">
      <UBadge variant="link" label="Link" />
    </Example>
    <Example name="With Icon">
      <div class="flex flex-wrap items-start gap-2">
        <UBadge color="neutral" variant="soft" icon="i-lucide-badge-check" label="Verified" />
        <UBadge
          color="neutral"
          variant="outline"
          trailing-icon="i-lucide-bookmark"
          label="Bookmark"
        />
      </div>
    </Example>
    <Example name="Spinner">
      <div class="flex flex-wrap items-start gap-2">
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
    </Example>
    <Example name="Invalid">
      <div class="flex flex-wrap items-start gap-2">
        <UBadge aria-invalid="true" label="Default" />
        <UBadge color="neutral" variant="outline" aria-invalid="true" label="Outline" />
      </div>
    </Example>
    <Example name="As Link">
      <div class="flex flex-wrap items-start gap-2">
        <UBadge as="a" href="#default" trailing-icon="i-lucide-arrow-up-right" label="Default" />
        <UBadge as="a" href="#secondary" color="neutral" variant="soft" label="Secondary" />
        <UBadge as="a" href="#destructive" color="error" variant="soft" label="Destructive" />
        <UBadge as="a" href="#outline" color="neutral" variant="outline" label="Outline" />
        <UBadge as="a" href="#ghost" color="neutral" variant="ghost" label="Ghost" />
        <UBadge as="a" href="#link" variant="link" label="Link" />
      </div>
    </Example>
  </ComponentPage>
</template>
