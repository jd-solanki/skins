<template>
  <ParityPage slug="skeleton">
    <ParityExample name="Demo" docs="skeleton-demo">
      <div class="flex items-center gap-4">
        <USkeleton class="h-12 w-12 rounded-full" />
        <div class="space-y-2">
          <USkeleton class="h-4 w-[250px]" />
          <USkeleton class="h-4 w-[200px]" />
        </div>
      </div>
    </ParityExample>
    <ParityExample name="Avatar" docs="skeleton-avatar">
      <div class="flex w-fit items-center gap-4">
        <USkeleton class="size-10 shrink-0 rounded-full" />
        <div class="grid gap-2">
          <USkeleton class="h-4 w-[150px]" />
          <USkeleton class="h-4 w-[100px]" />
        </div>
      </div>
    </ParityExample>
    <ParityExample name="Card" docs="skeleton-card">
      <UCard class="w-full max-w-xs">
        <template #header>
          <USkeleton class="h-4 w-2/3" />
          <USkeleton class="h-4 w-1/2" />
        </template>
        <USkeleton class="aspect-video w-full" />
      </UCard>
    </ParityExample>
    <ParityExample name="Text" docs="skeleton-text">
      <div class="flex w-full max-w-xs flex-col gap-2">
        <USkeleton class="h-4 w-full" />
        <USkeleton class="h-4 w-full" />
        <USkeleton class="h-4 w-3/4" />
      </div>
    </ParityExample>
    <ParityExample name="Form" docs="skeleton-form">
      <div class="flex w-full max-w-xs flex-col gap-7">
        <div class="flex flex-col gap-3">
          <USkeleton class="h-4 w-20" />
          <USkeleton class="h-8 w-full" />
        </div>
        <div class="flex flex-col gap-3">
          <USkeleton class="h-4 w-24" />
          <USkeleton class="h-8 w-full" />
        </div>
        <USkeleton class="h-8 w-24" />
      </div>
    </ParityExample>
    <ParityExample name="Table" docs="skeleton-table">
      <div class="flex w-full max-w-sm flex-col gap-2">
        <div v-for="row in 5" :key="row" class="flex gap-4">
          <USkeleton class="h-4 flex-1" />
          <USkeleton class="h-4 w-24" />
          <USkeleton class="h-4 w-20" />
        </div>
      </div>
    </ParityExample>
  </ParityPage>
</template>
