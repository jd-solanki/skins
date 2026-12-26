<template>
  <ComponentPage slug="separator">
    <Example name="Default">
      <USeparator />
    </Example>
    <Example name="Between Text">
      <div class="flex max-w-sm flex-col gap-4 text-sm">
        <div>The Foundation for your Design System</div>
        <USeparator />
        <div>A set of components that you can customize, extend, and build on.</div>
      </div>
    </Example>
    <Example name="Vertical">
      <div class="flex h-5 items-center gap-4 text-sm">
        <div>Blog</div>
        <USeparator orientation="vertical" />
        <div>Docs</div>
        <USeparator orientation="vertical" />
        <div>Source</div>
      </div>
    </Example>
    <Example name="Menu">
      <div class="flex items-center gap-4 text-sm">
        <div class="flex flex-col gap-1">
          <span class="font-medium">Settings</span>
          <span class="text-xs">Manage preferences</span>
        </div>
        <USeparator orientation="vertical" />
        <div class="flex flex-col gap-1">
          <span class="font-medium">Account</span>
          <span class="text-xs">Profile & security</span>
        </div>
      </div>
    </Example>
    <Example name="List">
      <div class="flex w-full max-w-sm flex-col gap-2 text-sm">
        <dl class="flex items-center justify-between">
          <dt>Item 1</dt>
          <dd>Value 1</dd>
        </dl>
        <USeparator />
        <dl class="flex items-center justify-between">
          <dt>Item 2</dt>
          <dd>Value 2</dd>
        </dl>
        <USeparator />
        <dl class="flex items-center justify-between">
          <dt>Item 3</dt>
          <dd>Value 3</dd>
        </dl>
      </div>
    </Example>
    <Example name="With Label" no-counterpart="shadcn/ui's Separator takes no content.">
      <USeparator label="Or continue with" />
    </Example>
    <Example name="Dashed" no-counterpart="shadcn/ui's Separator has no line styles.">
      <USeparator type="dashed" />
    </Example>
  </ComponentPage>
</template>
