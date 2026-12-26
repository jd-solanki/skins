<template>
  <ComponentPage slug="checkbox">
    <Example name="Default">
      <UCheckbox aria-label="Accept terms and conditions" />
    </Example>
    <Example name="Checked">
      <UCheckbox :default-value="true" aria-label="Accept terms and conditions" />
    </Example>
    <Example name="With Label">
      <div class="w-72">
        <UCheckbox label="Accept terms and conditions" />
      </div>
    </Example>
    <Example name="Description">
      <div class="w-72">
        <UCheckbox
          :default-value="true"
          label="Accept terms and conditions"
          description="By clicking this checkbox, you agree to the terms and conditions."
        />
      </div>
    </Example>
    <Example name="Choice Card">
      <div class="flex w-full max-w-sm flex-col gap-3">
        <UCheckbox
          variant="card"
          label="Enable notifications"
          description="You can enable or disable notifications at any time."
        />
        <UCheckbox
          :default-value="true"
          variant="card"
          label="Share across devices"
          description="Focus is shared across devices."
        />
      </div>
    </Example>
    <Example name="Invalid">
      <div class="flex w-72 flex-col gap-3">
        <UFormField error>
          <UCheckbox label="Accept terms and conditions" />
        </UFormField>
        <UFormField error>
          <UCheckbox :default-value="true" label="Enable notifications" />
        </UFormField>
      </div>
    </Example>
    <Example name="Disabled">
      <div class="flex w-72 flex-col gap-3">
        <UCheckbox disabled label="Enable notifications" />
        <UCheckbox disabled :default-value="true" label="Share across devices" />
      </div>
    </Example>
  </ComponentPage>
</template>
