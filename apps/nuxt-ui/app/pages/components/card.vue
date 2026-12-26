<script setup lang="ts">
const cover =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 9'%3E%3Crect width='16' height='9' fill='%23888'/%3E%3C/svg%3E";
</script>

<template>
  <ComponentPage slug="card">
    <Example name="Default">
      <UCard
        class="w-full max-w-sm"
        title="Scheduled reports"
        description="Weekly snapshots. No more manual exports."
      >
        <p>Send key metrics to channels or to specific teammates.</p>
        <template #footer>
          <UButton class="w-full" label="Set up scheduled reports" />
        </template>
      </UCard>
    </Example>
    <Example name="Title Only">
      <UCard class="w-full max-w-sm" title="Scheduled reports" />
    </Example>
    <Example name="Content Only">
      <UCard class="w-full max-w-sm">
        <p>Send key metrics to channels or to specific teammates.</p>
      </UCard>
    </Example>
    <Example name="With Borders">
      <UCard
        class="w-full max-w-sm"
        title="Scheduled reports"
        description="Weekly snapshots. No more manual exports."
        :ui="{ header: 'border-b', footer: 'border-t' }"
      >
        <p>Send key metrics to channels or to specific teammates.</p>
        <template #footer>
          <UButton color="neutral" variant="outline" label="See what's new" />
        </template>
      </UCard>
    </Example>
    <Example name="Edge To Edge">
      <UCard
        class="w-full max-w-sm"
        title="Terms of Service"
        description="Review the terms before accepting the agreement."
        :ui="{ body: '-mb-(--card-spacing)', footer: 'justify-end gap-2' }"
      >
        <div class="-mx-(--card-spacing) border-t px-(--card-spacing) py-4 leading-relaxed">
          <p>These terms govern your use of the workspace and its shared documents.</p>
        </div>
        <template #footer>
          <UButton color="neutral" variant="outline" label="Decline" />
          <UButton label="Accept" />
        </template>
      </UCard>
    </Example>
    <Example name="Image">
      <UCard class="w-full max-w-sm">
        <template #header>
          <img :src="cover" alt="Event cover" class="aspect-video w-full object-cover" />
        </template>
        <p>A practical talk on component APIs, accessibility, and shipping faster.</p>
        <template #footer>
          <UButton class="w-full" label="View Event" />
        </template>
      </UCard>
    </Example>
    <Example name="Custom Spacing">
      <UCard
        class="w-full max-w-sm [--card-spacing:--spacing(8)]"
        title="Scheduled reports"
        description="Weekly snapshots. No more manual exports."
      >
        <p>Send key metrics to channels or to specific teammates.</p>
        <template #footer>
          <UButton class="w-full" label="Set up scheduled reports" />
        </template>
      </UCard>
    </Example>
    <Example name="Small" no-counterpart="Nuxt UI's Card has no size prop." />
    <Example
      name="With Action"
      no-counterpart="Nuxt UI's Card has no action slot, and its header slot replaces the title and the description."
    />
  </ComponentPage>
</template>
