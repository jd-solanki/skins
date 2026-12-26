<template>
  <ComponentPage slug="switch">
    <Example name="Default">
      <USwitch aria-label="Airplane Mode" />
    </Example>
    <Example name="Checked">
      <USwitch :default-value="true" aria-label="Airplane Mode" />
    </Example>
    <Example name="With Label">
      <div class="w-72">
        <USwitch label="Airplane Mode" />
      </div>
    </Example>
    <Example name="Description">
      <div class="w-72">
        <USwitch
          :default-value="true"
          label="Share across devices"
          description="Focus is shared across devices, and turns off when you leave the app."
        />
      </div>
    </Example>
    <Example name="Size">
      <div class="flex w-72 flex-col gap-3">
        <USwitch size="sm" label="Small" />
        <USwitch size="sm" :default-value="true" label="Small, checked" />
        <USwitch label="Default" />
      </div>
    </Example>
    <Example name="Invalid">
      <div class="flex w-72 flex-col gap-3">
        <UFormField error>
          <USwitch label="Accept terms and conditions" />
        </UFormField>
        <UFormField error>
          <USwitch :default-value="true" label="Enable notifications" />
        </UFormField>
      </div>
    </Example>
    <Example name="Disabled">
      <div class="flex w-72 flex-col gap-3">
        <USwitch disabled label="Airplane Mode" />
        <USwitch disabled :default-value="true" label="Share across devices" />
      </div>
    </Example>
    <Example
      name="Choice Card"
      no-counterpart="Nuxt UI's Switch has no card variant, and always puts the switch before its label."
    />
  </ComponentPage>
</template>
