<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
const demo1 = {
  plans: [
    {
      title: "Solo",
      description: "Tailored for indie hackers.",
      price: "$249",
      features: ["One developer", "Lifetime access"],
      button: { label: "Buy now" },
    },
    {
      title: "Startup",
      description: "Best suited for small teams.",
      price: "$499",
      features: ["Up to 5 developers", "Everything in Solo"],
      button: { label: "Buy now" },
    },
    {
      title: "Organization",
      description: "Ideal for larger teams and organizations.",
      price: "$999",
      features: ["Up to 20 developers", "Everything in Startup"],
      button: { label: "Buy now" },
    },
  ],
};
const demo2 = {
  orientation: "vertical",
  plans: [
    {
      title: "Solo",
      description: "Tailored for indie hackers.",
      price: "$249",
      features: ["One developer", "Lifetime access"],
      button: { label: "Buy now" },
    },
    {
      title: "Startup",
      description: "Best suited for small teams.",
      price: "$499",
      features: ["Up to 5 developers", "Everything in Solo"],
      button: { label: "Buy now" },
    },
    {
      title: "Organization",
      description: "Ideal for larger teams and organizations.",
      price: "$999",
      features: ["Up to 20 developers", "Everything in Startup"],
      button: { label: "Buy now" },
    },
  ],
  class: "w-full",
};
const demo3 = {
  compact: true,
  plans: [
    {
      title: "Solo",
      description: "Tailored for indie hackers.",
      price: "$249",
      features: ["One developer", "Lifetime access"],
      button: { label: "Buy now" },
    },
    {
      title: "Startup",
      description: "Best suited for small teams.",
      price: "$499",
      scale: true,
      features: ["Up to 5 developers", "Everything in Solo"],
      button: { label: "Buy now" },
    },
    {
      title: "Organization",
      description: "Ideal for larger teams and organizations.",
      price: "$999",
      features: ["Up to 20 developers", "Everything in Startup"],
      button: { label: "Buy now" },
    },
  ],
};
const demo4 = {
  scale: true,
  plans: [
    {
      title: "Solo",
      description: "Tailored for indie hackers.",
      price: "$249",
      features: ["One developer", "Lifetime access"],
      button: { label: "Buy now" },
    },
    {
      title: "Startup",
      description: "Best suited for small teams.",
      price: "$499",
      scale: true,
      features: ["Up to 5 developers", "Everything in Solo"],
      button: { label: "Buy now" },
    },
    {
      title: "Organization",
      description: "Ideal for larger teams and organizations.",
      price: "$999",
      features: ["Up to 20 developers", "Everything in Startup"],
      button: { label: "Buy now" },
    },
  ],
};
</script>
<template>
  <DocsPage slug="pricing-plans">
    <DocsSection title="Plans">
      <DocsDemo theme="pricingPlans" :props="demo1" v-slot="{ props }">
        <UPricingPlans v-bind="props"></UPricingPlans>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Orientation">
      <DocsDemo
        theme="pricingPlans"
        :props="demo2"
        :controls="[{ key: 'orientation', label: 'orientation' }]"
        v-slot="{ props }"
      >
        <UPricingPlans v-bind="props"></UPricingPlans>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Compact">
      <DocsDemo theme="pricingPlans" :props="demo3" frame-class="p-8" v-slot="{ props }">
        <UPricingPlans v-bind="props"></UPricingPlans>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Scale">
      <DocsDemo theme="pricingPlans" :props="demo4" frame-class="p-8" v-slot="{ props }">
        <UPricingPlans v-bind="props"></UPricingPlans>
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
