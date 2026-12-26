<script setup lang="ts">
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
</script>

<template>
  <ComponentPage slug="field">
    <Example name="Default">
      <div class="flex w-full max-w-xs flex-col gap-6">
        <UFormField label="Username">
          <UInput placeholder="Max Leiter" />
        </UFormField>
        <UFormField label="Email">
          <UInput type="email" placeholder="m@example.com" />
        </UFormField>
      </div>
    </Example>
    <Example name="Description">
      <div class="flex w-full max-w-xs flex-col gap-6">
        <UFormField label="Username" help="Choose a unique username for your account.">
          <UInput placeholder="Max Leiter" />
        </UFormField>
        <UFormField label="Password" description="Must be at least 8 characters long.">
          <UInput type="password" placeholder="••••••••" />
        </UFormField>
      </div>
    </Example>
    <Example name="Textarea">
      <UFormField class="max-w-xs" label="Feedback" help="Share your thoughts about our service.">
        <UTextarea placeholder="Your feedback helps us improve..." :rows="4" />
      </UFormField>
    </Example>
    <Example name="Invalid">
      <div class="flex w-full max-w-xs flex-col gap-6">
        <UFormField label="Email" error="Enter a valid email address.">
          <UInput default-value="m@example" />
        </UFormField>
        <UFormField label="Password" description="Must be at least 8 characters long." error>
          <UInput type="password" default-value="secret" />
        </UFormField>
      </div>
    </Example>
    <Example name="Disabled">
      <UFormField class="max-w-xs" label="Email" help="Your team manages this address.">
        <UInput placeholder="m@example.com" disabled />
      </UFormField>
    </Example>
    <Example name="Horizontal">
      <div class="flex w-full max-w-sm flex-col gap-6">
        <UFormField orientation="horizontal" label="Multi-factor authentication">
          <USwitch />
        </UFormField>
        <UFormField
          orientation="horizontal"
          label="Sync folders"
          description="Your Desktop and Documents folders are synced with your other devices."
        >
          <USwitch :default-value="true" />
        </UFormField>
      </div>
    </Example>
    <Example
      name="Fieldset"
      no-counterpart="Nuxt UI's FormField wraps one control. It has no fieldset, legend or field group."
    />
    <Example
      name="Responsive"
      no-counterpart="Nuxt UI's FormField is vertical or horizontal. It cannot switch with the width of its container."
    />
    <Example
      name="Hint and Required"
      no-counterpart="shadcn/ui's Field has no hint beside the label and no mark for a required field."
    >
      <UFormField class="max-w-xs" label="Email" hint="Work address" required>
        <UInput placeholder="m@example.com" />
      </UFormField>
    </Example>
    <Example name="Size" no-counterpart="shadcn/ui's Field has one size, Nuxt UI's md.">
      <div class="flex w-full max-w-xs flex-col gap-6">
        <UFormField v-for="size in sizes" :key="size" :size="size" :label="size" help="Help">
          <UInput :placeholder="size" />
        </UFormField>
      </div>
    </Example>
  </ComponentPage>
</template>
