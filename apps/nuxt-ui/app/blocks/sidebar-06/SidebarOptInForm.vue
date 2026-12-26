<template>
  <UCard
    title="Subscribe to our newsletter"
    description="Opt-in to receive updates and news about the sidebar."
    class="gap-2 py-4 shadow-none"
    :ui="{ header: 'px-4 sm:px-4', title: 'text-sm', body: 'px-4 sm:px-4' }"
  >
    <form>
      <div class="grid gap-2.5">
        <UInput type="email" placeholder="Email" />
        <UButton
          block
          label="Subscribe"
          class="bg-sidebar-primary text-sidebar-primary-foreground shadow-none"
        />
      </div>
    </form>
  </UCard>
</template>
