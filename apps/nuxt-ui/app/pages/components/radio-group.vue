<script setup lang="ts">
const densities = [
  { value: "default", label: "Default" },
  { value: "comfortable", label: "Comfortable" },
  { value: "compact", label: "Compact" },
];
const describedDensities = [
  { value: "default", label: "Default", description: "Standard spacing for most use cases." },
  { value: "comfortable", label: "Comfortable", description: "More space between elements." },
  { value: "compact", label: "Compact", description: "Minimal spacing for dense layouts." },
];
const describedPlans = [
  { value: "plus", label: "Plus", description: "For individuals and small teams." },
  { value: "pro", label: "Pro", description: "For growing businesses." },
  { value: "enterprise", label: "Enterprise", description: "For large teams and enterprises." },
];
const subscriptions = [
  { value: "monthly", label: "Monthly ($9.99/month)" },
  { value: "yearly", label: "Yearly ($99.99/year)" },
  { value: "lifetime", label: "Lifetime ($299.99)" },
];
const options = [
  { value: "option1", label: "Disabled", disabled: true },
  { value: "option2", label: "Option 2" },
  { value: "option3", label: "Option 3" },
];
const channels = [
  { value: "email", label: "Email only" },
  { value: "sms", label: "SMS only" },
  { value: "both", label: "Both Email & SMS" },
];
const plans = [
  { value: "plus", label: "Plus" },
  { value: "pro", label: "Pro" },
  { value: "enterprise", label: "Enterprise" },
];
</script>

<template>
  <ComponentPage slug="radio-group">
    <Example name="Demo" docs="radio-group-demo">
      <URadioGroup default-value="comfortable" :items="densities" class="w-fit" />
    </Example>
    <Example name="Description" docs="radio-group-description">
      <URadioGroup default-value="comfortable" :items="describedDensities" class="w-fit" />
    </Example>
    <Example name="Choice Card" docs="radio-group-choice-card">
      <URadioGroup
        default-value="plus"
        variant="card"
        indicator="end"
        :items="describedPlans"
        class="max-w-sm"
      />
    </Example>
    <Example name="Fieldset" docs="radio-group-fieldset">
      <UFormField
        label="Subscription Plan"
        description="Yearly and lifetime plans offer significant savings."
        class="w-full max-w-xs"
      >
        <URadioGroup
          default-value="monthly"
          :items="subscriptions"
          :ui="{ label: 'font-normal' }"
        />
      </UFormField>
    </Example>
    <Example name="Disabled" docs="radio-group-disabled">
      <URadioGroup
        default-value="option2"
        :items="options"
        class="w-fit"
        :ui="{ label: 'font-normal' }"
      />
    </Example>
    <Example name="Invalid" docs="radio-group-invalid">
      <UFormField
        label="Notification Preferences"
        description="Choose how you want to receive notifications."
        error
        class="w-full max-w-xs"
      >
        <URadioGroup default-value="email" :items="channels" :ui="{ label: 'font-normal' }" />
      </UFormField>
    </Example>
    <Example name="Legend Only">
      <URadioGroup default-value="plus" legend="Subscription Plan" :items="plans" />
    </Example>
    <Example name="Disabled Group">
      <URadioGroup default-value="plus" disabled :items="plans" />
    </Example>
  </ComponentPage>
</template>
