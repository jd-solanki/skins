<template>
  <UFieldGroup>
    <UButton color="neutral" variant="outline">
      <UIcon name="i-lucide-bot" class="size-4" /> Copilot
    </UButton>
    <UPopover :content="{ align: 'end' }" :ui="{ content: 'rounded-xl text-sm' }">
      <UButton
        color="neutral"
        variant="outline"
        icon="i-lucide-chevron-down"
        aria-label="Open Popover"
      />
      <template #content>
        <div class="flex flex-col gap-1 text-sm">
          <h2 class="text-base font-medium">Start a new task with Copilot</h2>
          <p class="text-muted">Describe your task in natural language.</p>
        </div>
        <UFormField help="Copilot will open a pull request for review.">
          <UTextarea aria-label="Task Description" placeholder="I need to..." class="resize-none" />
        </UFormField>
      </template>
    </UPopover>
  </UFieldGroup>
</template>
