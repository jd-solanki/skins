<template>
  <ParityPage slug="switch">
    <ParityExample name="Demo" docs="switch-demo">
      <USwitch label="Airplane Mode" />
    </ParityExample>
    <ParityExample name="Description" docs="switch-description">
      <UFormField
        orientation="horizontal"
        label="Share across devices"
        description="Focus is shared across devices, and turns off when you leave the app."
        class="max-w-sm"
      >
        <USwitch />
      </UFormField>
    </ParityExample>
    <ParityExample
      name="Choice Card"
      docs="switch-choice-card"
      no-counterpart="Nuxt UI's Switch has no card variant. A FormField puts the label before the switch, but has no card either."
    />
    <ParityExample name="Disabled" docs="switch-disabled">
      <USwitch disabled label="Disabled" class="w-fit" />
    </ParityExample>
    <ParityExample name="Invalid" docs="switch-invalid">
      <UFormField
        orientation="horizontal"
        label="Accept terms and conditions"
        description="You must accept the terms and conditions to continue."
        error
        class="max-w-sm"
      >
        <USwitch />
      </UFormField>
    </ParityExample>
    <ParityExample name="Size" docs="switch-sizes">
      <div class="flex w-full max-w-[10rem] flex-col gap-6">
        <USwitch size="sm" label="Small" />
        <USwitch label="Default" />
      </div>
    </ParityExample>
    <ParityExample name="Checked">
      <USwitch :default-value="true" aria-label="Airplane Mode" />
    </ParityExample>
    <ParityExample name="Switch First">
      <div class="w-72">
        <USwitch
          :default-value="true"
          label="Share across devices"
          description="Focus is shared across devices, and turns off when you leave the app."
        />
      </div>
    </ParityExample>
    <ParityExample name="Invalid Checked">
      <div class="w-72">
        <UFormField error>
          <USwitch :default-value="true" label="Enable notifications" />
        </UFormField>
      </div>
    </ParityExample>
    <ParityExample name="Disabled Checked">
      <div class="w-72">
        <USwitch disabled :default-value="true" label="Share across devices" />
      </div>
    </ParityExample>
  </ParityPage>
</template>
