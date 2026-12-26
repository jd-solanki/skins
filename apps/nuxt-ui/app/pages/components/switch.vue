<template>
  <ComponentPage slug="switch">
    <Example name="Demo" docs="switch-demo">
      <USwitch label="Airplane Mode" />
    </Example>
    <Example name="Description" docs="switch-description">
      <UFormField
        orientation="horizontal"
        label="Share across devices"
        description="Focus is shared across devices, and turns off when you leave the app."
        class="max-w-sm"
      >
        <USwitch />
      </UFormField>
    </Example>
    <Example
      name="Choice Card"
      docs="switch-choice-card"
      no-counterpart="Nuxt UI's Switch has no card variant. A FormField puts the label before the switch, but has no card either."
    />
    <Example name="Disabled" docs="switch-disabled">
      <USwitch disabled label="Disabled" class="w-fit" />
    </Example>
    <Example name="Invalid" docs="switch-invalid">
      <UFormField
        orientation="horizontal"
        label="Accept terms and conditions"
        description="You must accept the terms and conditions to continue."
        error
        class="max-w-sm"
      >
        <USwitch />
      </UFormField>
    </Example>
    <Example name="Size" docs="switch-sizes">
      <div class="flex w-full max-w-[10rem] flex-col gap-6">
        <USwitch size="sm" label="Small" />
        <USwitch label="Default" />
      </div>
    </Example>
    <Example name="Checked">
      <USwitch :default-value="true" aria-label="Airplane Mode" />
    </Example>
    <Example name="Switch First">
      <div class="w-72">
        <USwitch
          :default-value="true"
          label="Share across devices"
          description="Focus is shared across devices, and turns off when you leave the app."
        />
      </div>
    </Example>
    <Example name="Invalid Checked">
      <div class="w-72">
        <UFormField error>
          <USwitch :default-value="true" label="Enable notifications" />
        </UFormField>
      </div>
    </Example>
    <Example name="Disabled Checked">
      <div class="w-72">
        <USwitch disabled :default-value="true" label="Share across devices" />
      </div>
    </Example>
  </ComponentPage>
</template>
