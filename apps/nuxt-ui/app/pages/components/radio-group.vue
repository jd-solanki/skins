<script setup lang="ts">
const densities = [
  {
    value: "default",
    label: "Default",
    description: "Standard spacing for most use cases.",
  },
  { value: "comfortable", label: "Comfortable", description: "More space between elements." },
  { value: "compact", label: "Compact", description: "Minimal spacing for dense layouts." },
];
const densityLabels = densities.map(({ value, label }) => ({ value, label }));
const densitiesWithDisabled = densityLabels.map((item) => ({
  ...item,
  disabled: item.value === "default",
}));

const plans = [
  { value: "plus", label: "Plus", description: "For individuals and small teams." },
  { value: "pro", label: "Pro", description: "For growing businesses." },
  { value: "enterprise", label: "Enterprise", description: "For large teams and enterprises." },
];
const planLabels = plans.map(({ value, label }) => ({ value, label }));
</script>

<template>
  <ComponentPage slug="radio-group">
    <Example name="Default">
      <URadioGroup default-value="comfortable" :items="densityLabels" />
    </Example>
    <Example name="Description">
      <URadioGroup default-value="comfortable" :items="densities" />
    </Example>
    <Example name="Fieldset">
      <URadioGroup default-value="plus" legend="Subscription Plan" :items="planLabels" />
    </Example>
    <Example name="Choice Card">
      <div class="w-full max-w-sm">
        <URadioGroup default-value="plus" variant="card" indicator="end" :items="plans" />
      </div>
    </Example>
    <Example name="Invalid">
      <UFormField error>
        <URadioGroup default-value="comfortable" :items="densityLabels" />
      </UFormField>
    </Example>
    <Example name="Disabled">
      <URadioGroup default-value="comfortable" disabled :items="densityLabels" />
    </Example>
    <Example name="Disabled Item">
      <URadioGroup default-value="comfortable" :items="densitiesWithDisabled" />
    </Example>
  </ComponentPage>
</template>
