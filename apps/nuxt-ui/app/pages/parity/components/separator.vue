<template>
  <ParityPage slug="separator">
    <ParityExample name="Demo" docs="separator-demo">
      <div class="flex max-w-sm flex-col gap-4 text-sm">
        <div class="flex flex-col gap-1.5">
          <div class="leading-none font-medium">shadcn/ui</div>
          <div class="text-muted-foreground">The Foundation for your Design System</div>
        </div>
        <USeparator />
        <div>
          A set of beautifully designed components that you can customize, extend, and build on.
        </div>
      </div>
    </ParityExample>
    <ParityExample name="Vertical" docs="separator-vertical">
      <div class="flex h-5 items-center gap-4 text-sm">
        <div>Blog</div>
        <USeparator orientation="vertical" />
        <div>Docs</div>
        <USeparator orientation="vertical" />
        <div>Source</div>
      </div>
    </ParityExample>
    <ParityExample name="Menu" docs="separator-menu">
      <div class="flex items-center gap-2 text-sm md:gap-4">
        <div class="flex flex-col gap-1">
          <span class="font-medium">Settings</span>
          <span class="text-xs text-muted-foreground">Manage preferences</span>
        </div>
        <USeparator orientation="vertical" />
        <div class="flex flex-col gap-1">
          <span class="font-medium">Account</span>
          <span class="text-xs text-muted-foreground">Profile & security</span>
        </div>
        <USeparator orientation="vertical" class="hidden md:block" />
        <div class="hidden flex-col gap-1 md:flex">
          <span class="font-medium">Help</span>
          <span class="text-xs text-muted-foreground">Support & docs</span>
        </div>
      </div>
    </ParityExample>
    <ParityExample name="List" docs="separator-list">
      <div class="flex w-full max-w-sm flex-col gap-2 text-sm">
        <dl class="flex items-center justify-between">
          <dt>Item 1</dt>
          <dd class="text-muted-foreground">Value 1</dd>
        </dl>
        <USeparator />
        <dl class="flex items-center justify-between">
          <dt>Item 2</dt>
          <dd class="text-muted-foreground">Value 2</dd>
        </dl>
        <USeparator />
        <dl class="flex items-center justify-between">
          <dt>Item 3</dt>
          <dd class="text-muted-foreground">Value 3</dd>
        </dl>
      </div>
    </ParityExample>
    <ParityExample name="With Label" no-counterpart="shadcn/ui's Separator takes no content.">
      <USeparator label="Or continue with" />
    </ParityExample>
    <ParityExample name="Dashed" no-counterpart="shadcn/ui's Separator has no line styles.">
      <USeparator type="dashed" />
    </ParityExample>
  </ParityPage>
</template>
