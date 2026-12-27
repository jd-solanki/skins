<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
const demo1 = { title: "Solo", class: "w-96" };
const demo2 = { title: "Solo", description: "For bootstrappers and indie hackers.", class: "w-96" };
const demo3 = {
  title: "Solo",
  description: "For bootstrappers and indie hackers.",
  badge: "Most popular",
  class: "w-96",
};
const demo4 = {
  title: "Solo",
  description: "For bootstrappers and indie hackers.",
  badge: { label: "Most popular", color: "neutral", variant: "solid" },
  class: "w-96",
};
const demo5 = {
  title: "Solo",
  description: "For bootstrappers and indie hackers.",
  price: "$249",
  class: "w-96",
};
const demo6 = {
  title: "Solo",
  description: "For bootstrappers and indie hackers.",
  price: "$249",
  discount: "$199",
  class: "w-96",
};
const demo7 = {
  title: "Solo",
  description: "For bootstrappers and indie hackers.",
  price: "$9",
  billingCycle: "/month",
  billingPeriod: "billed annually",
  class: "w-96",
};
const demo8 = {
  title: "Solo",
  description: "For bootstrappers and indie hackers.",
  price: "$249",
  features: [
    "One developer",
    "Unlimited projects",
    "Access to GitHub repository",
    "Unlimited patch & minor updates",
    "Lifetime access",
  ],
  class: "w-96",
};
const demo9 = {
  title: "Solo",
  description: "For bootstrappers and indie hackers.",
  price: "$249",
  features: [
    { title: "One developer", icon: "i-lucide-user" },
    { title: "Unlimited projects", icon: "i-lucide-infinity" },
    { title: "Access to GitHub repository", icon: "i-lucide-github" },
    { title: "Unlimited patch & minor updates", icon: "i-lucide-refresh-cw" },
    { title: "Lifetime access", icon: "i-lucide-clock" },
  ],
  class: "w-96",
};
const demo10 = {
  title: "Solo",
  description: "For bootstrappers and indie hackers.",
  price: "$249",
  features: [
    "One developer",
    "Unlimited projects",
    "Access to GitHub repository",
    "Unlimited patch & minor updates",
    "Lifetime access",
  ],
  button: { label: "Buy now" },
  class: "w-96",
};
const demo11 = {
  title: "Solo",
  description: "For bootstrappers and indie hackers.",
  price: "$249",
  features: [
    "One developer",
    "Unlimited projects",
    "Access to GitHub repository",
    "Unlimited patch & minor updates",
    "Lifetime access",
  ],
  button: { label: "Buy now" },
  variant: "subtle",
  class: "w-96",
};
const demo12 = {
  title: "Solo",
  description: "For bootstrappers and indie hackers.",
  price: "$249",
  features: [
    "One developer",
    "Unlimited projects",
    "Access to GitHub repository",
    "Lifetime access",
  ],
  button: { label: "Buy now" },
  orientation: "horizontal",
  variant: "outline",
  class: "w-full",
};
const demo13 = {
  title: "Solo",
  description: "For bootstrappers and indie hackers.",
  price: "$249",
  features: [
    "One developer",
    "Unlimited projects",
    "Access to GitHub repository",
    "Lifetime access",
  ],
  button: { label: "Buy now" },
  orientation: "horizontal",
  tagline: "Pay once, own it forever",
  class: "w-full",
};
const demo14 = {
  title: "Solo",
  description: "For bootstrappers and indie hackers.",
  price: "$249",
  features: [
    "One developer",
    "Unlimited projects",
    "Access to GitHub repository",
    "Lifetime access",
  ],
  button: { label: "Buy now" },
  orientation: "horizontal",
  tagline: "Pay once, own it forever",
  terms: "Invoices and receipts available.",
  class: "w-full",
};
const demo15 = {
  title: "Solo",
  description: "For bootstrappers and indie hackers.",
  price: "$249",
  features: [
    "One developer",
    "Unlimited projects",
    "Access to GitHub repository",
    "Unlimited patch & minor updates",
    "Lifetime access",
  ],
  button: { label: "Buy now" },
  highlight: true,
  class: "w-96",
};
</script>
<template>
  <DocsPage slug="pricing-plan">
    <DocsSection title="Usage">
      <DocsDemo>
        <UPricingPlan
          title="Solo"
          description="For bootstrappers and indie hackers."
          price="$249"
          discount="$199"
          billing-cycle="/month"
          badge="Most popular"
          :features="
            [
              'One developer',
              'Unlimited projects',
              'Access to GitHub repository',
              'Unlimited patch & minor updates',
              'Lifetime access',
            ] as any
          "
          :button="{ label: 'Buy now' } as any"
          class="w-96"
        >
        </UPricingPlan>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Title">
      <DocsDemo
        theme="pricingPlan"
        :props="demo1"
        :controls="[{ key: 'title', label: 'title' }]"
        v-slot="{ props }"
      >
        <UPricingPlan v-bind="props"></UPricingPlan>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Description">
      <DocsDemo
        theme="pricingPlan"
        :props="demo2"
        :controls="[{ key: 'description', label: 'description' }]"
        v-slot="{ props }"
      >
        <UPricingPlan v-bind="props"></UPricingPlan>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Badge">
      <DocsDemo
        theme="pricingPlan"
        :props="demo3"
        :controls="[{ key: 'badge', label: 'badge' }]"
        v-slot="{ props }"
      >
        <UPricingPlan v-bind="props"></UPricingPlan>
      </DocsDemo>
      <DocsDemo theme="pricingPlan" :props="demo4" v-slot="{ props }">
        <UPricingPlan v-bind="props"></UPricingPlan>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Price">
      <DocsDemo
        theme="pricingPlan"
        :props="demo5"
        :controls="[{ key: 'price', label: 'price' }]"
        v-slot="{ props }"
      >
        <UPricingPlan v-bind="props"></UPricingPlan>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Discount">
      <DocsDemo
        theme="pricingPlan"
        :props="demo6"
        :controls="[
          { key: 'price', label: 'price' },
          { key: 'discount', label: 'discount' },
        ]"
        v-slot="{ props }"
      >
        <UPricingPlan v-bind="props"></UPricingPlan>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Billing">
      <DocsDemo
        theme="pricingPlan"
        :props="demo7"
        :controls="[
          { key: 'price', label: 'price' },
          { key: 'billingCycle', label: 'billingCycle' },
          { key: 'billingPeriod', label: 'billingPeriod' },
        ]"
        v-slot="{ props }"
      >
        <UPricingPlan v-bind="props"></UPricingPlan>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Features">
      <DocsDemo theme="pricingPlan" :props="demo8" v-slot="{ props }">
        <UPricingPlan v-bind="props"></UPricingPlan>
      </DocsDemo>
      <DocsDemo theme="pricingPlan" :props="demo9" v-slot="{ props }">
        <UPricingPlan v-bind="props"></UPricingPlan>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Button">
      <DocsDemo
        theme="pricingPlan"
        :props="demo10"
        :controls="[{ key: 'button.label', label: 'button.label' }]"
        v-slot="{ props }"
      >
        <UPricingPlan v-bind="props"></UPricingPlan>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Variant">
      <DocsDemo
        theme="pricingPlan"
        :props="demo11"
        :controls="[{ key: 'variant', label: 'variant' }]"
        v-slot="{ props }"
      >
        <UPricingPlan v-bind="props"></UPricingPlan>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Orientation">
      <DocsDemo
        theme="pricingPlan"
        :props="demo12"
        :controls="[
          { key: 'orientation', label: 'orientation' },
          { key: 'variant', label: 'variant' },
        ]"
        v-slot="{ props }"
      >
        <UPricingPlan v-bind="props"></UPricingPlan>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Tagline">
      <DocsDemo
        theme="pricingPlan"
        :props="demo13"
        :controls="[{ key: 'tagline', label: 'tagline' }]"
        v-slot="{ props }"
      >
        <UPricingPlan v-bind="props"></UPricingPlan>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Terms">
      <DocsDemo
        theme="pricingPlan"
        :props="demo14"
        :controls="[{ key: 'terms', label: 'terms' }]"
        v-slot="{ props }"
      >
        <UPricingPlan v-bind="props"></UPricingPlan>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Highlight">
      <DocsDemo
        theme="pricingPlan"
        :props="demo15"
        :controls="[{ key: 'highlight', label: 'highlight' }]"
        v-slot="{ props }"
      >
        <UPricingPlan v-bind="props"></UPricingPlan>
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
