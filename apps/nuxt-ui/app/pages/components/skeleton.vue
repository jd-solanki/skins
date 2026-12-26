<template>
  <ComponentPage slug="skeleton">
    <Example name="Default">
      <div class="flex items-center gap-4">
        <USkeleton class="h-12 w-12 rounded-full" />
        <div class="space-y-2">
          <USkeleton class="h-4 w-[250px]" />
          <USkeleton class="h-4 w-[200px]" />
        </div>
      </div>
    </Example>
    <Example name="Avatar">
      <div class="flex w-fit items-center gap-4">
        <USkeleton class="size-10 shrink-0 rounded-full" />
        <div class="grid gap-2">
          <USkeleton class="h-4 w-[150px]" />
          <USkeleton class="h-4 w-[100px]" />
        </div>
      </div>
    </Example>
    <Example name="Text">
      <div class="flex w-full max-w-xs flex-col gap-2">
        <USkeleton class="h-4 w-full" />
        <USkeleton class="h-4 w-full" />
        <USkeleton class="h-4 w-3/4" />
      </div>
    </Example>
    <Example name="Image">
      <USkeleton class="aspect-video w-full max-w-xs" />
    </Example>
    <Example name="Form">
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
    </Example>
  </ComponentPage>
</template>
