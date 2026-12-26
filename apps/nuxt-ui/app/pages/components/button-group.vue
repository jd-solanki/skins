<script setup lang="ts">
const currencies = [
  { label: "USD", value: "usd" },
  { label: "EUR", value: "eur" },
];
</script>

<template>
  <ComponentPage slug="button-group">
    <Example name="Default">
      <UFieldGroup>
        <UButton color="neutral" variant="outline" label="Archive" />
        <UButton color="neutral" variant="outline" label="Report" />
        <UButton color="neutral" variant="outline" label="Snooze" />
      </UFieldGroup>
    </Example>
    <Example name="Size">
      <div class="flex flex-col items-start gap-4">
        <UFieldGroup size="sm">
          <UButton color="neutral" variant="outline" label="Small" />
          <UButton color="neutral" variant="outline" label="Group" />
          <UButton color="neutral" variant="outline" icon="i-lucide-plus" aria-label="Add" />
        </UFieldGroup>
        <UFieldGroup size="lg">
          <UButton color="neutral" variant="outline" label="Large" />
          <UButton color="neutral" variant="outline" label="Group" />
          <UButton color="neutral" variant="outline" icon="i-lucide-plus" aria-label="Add" />
        </UFieldGroup>
      </div>
    </Example>
    <Example name="Vertical">
      <UFieldGroup orientation="vertical" aria-label="Media controls">
        <UButton color="neutral" variant="outline" icon="i-lucide-plus" aria-label="Increase" />
        <UButton color="neutral" variant="outline" icon="i-lucide-minus" aria-label="Decrease" />
      </UFieldGroup>
    </Example>
    <Example name="Separator">
      <div class="flex flex-col items-start gap-4">
        <UFieldGroup>
          <UButton color="neutral" variant="soft" label="Copy" />
          <USeparator orientation="vertical" />
          <UButton color="neutral" variant="soft" label="Paste" />
        </UFieldGroup>
        <UFieldGroup orientation="vertical">
          <UButton color="neutral" variant="soft" label="Copy" />
          <USeparator />
          <UButton color="neutral" variant="soft" label="Paste" />
        </UFieldGroup>
      </div>
    </Example>
    <Example name="Nested">
      <UFieldGroup>
        <UFieldGroup>
          <UButton color="neutral" variant="outline" label="1" />
          <UButton color="neutral" variant="outline" label="2" />
        </UFieldGroup>
        <UFieldGroup>
          <UButton
            color="neutral"
            variant="outline"
            icon="i-lucide-arrow-right"
            aria-label="Next"
          />
        </UFieldGroup>
      </UFieldGroup>
    </Example>
    <Example name="With Input">
      <UFieldGroup>
        <UInput placeholder="Search..." />
        <UButton color="neutral" variant="outline" icon="i-lucide-search" aria-label="Search" />
      </UFieldGroup>
    </Example>
    <Example name="With Text">
      <UFieldGroup>
        <UBadge color="neutral" variant="outline" size="lg" label="https://" />
        <UInput placeholder="example.com" />
      </UFieldGroup>
    </Example>
    <Example name="With Select">
      <UFieldGroup>
        <USelect :items="currencies" default-value="usd" aria-label="Currency" />
        <UInput placeholder="10.00" />
      </UFieldGroup>
    </Example>
  </ComponentPage>
</template>
