<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import PricingTableSlotsExample from "~/docs/examples/pricing-table/PricingTableSlotsExample.vue";
const demo1 = {
  tiers: [
    {
      id: "solo",
      title: "Solo",
      description: "For indie hackers.",
      price: "$249",
      billingCycle: "/month",
      billingPeriod: "billed annually",
      badge: "Most popular",
      button: { label: "Buy now", variant: "subtle" },
    },
    {
      id: "team",
      title: "Team",
      description: "For growing teams.",
      price: "$499",
      billingCycle: "/month",
      billingPeriod: "billed annually",
      button: { label: "Buy now" },
      highlight: true,
    },
    {
      id: "enterprise",
      title: "Enterprise",
      description: "For large organizations.",
      price: "Custom",
      button: { label: "Contact sales", color: "neutral" },
    },
  ],
  class: "border-b border-default",
};
const demo2 = {
  tiers: [
    {
      id: "solo",
      title: "Solo",
      price: "$249",
      description: "For indie hackers.",
      billingCycle: "/month",
      button: { label: "Buy now", variant: "subtle" },
    },
    {
      id: "team",
      title: "Team",
      price: "$499",
      description: "For growing teams.",
      billingCycle: "/month",
      button: { label: "Buy now" },
    },
    {
      id: "enterprise",
      title: "Enterprise",
      price: "Custom",
      description: "For large organizations.",
      button: { label: "Contact sales", color: "neutral" },
    },
  ],
  sections: [
    {
      title: "Features",
      features: [
        { title: "Number of developers", tiers: { solo: "1", team: "5", enterprise: "Unlimited" } },
        { title: "Projects", tiers: { solo: true, team: true, enterprise: true } },
      ],
    },
    {
      title: "Security",
      features: [{ title: "SSO", tiers: { solo: false, team: true, enterprise: true } }],
    },
  ],
};
</script>
<template>
  <DocsPage slug="pricing-table">
    <DocsSection title="Usage">
      <DocsDemo>
        <UPricingTable
          :tiers="
            [
              {
                id: 'solo',
                title: 'Solo',
                description: 'For indie hackers.',
                price: '$249',
                billingCycle: '/month',
                billingPeriod: 'billed annually',
                badge: 'Most popular',
                button: { label: 'Buy now', variant: 'subtle' },
              },
              {
                id: 'team',
                title: 'Team',
                description: 'For growing teams.',
                price: '$499',
                billingCycle: '/month',
                billingPeriod: 'billed annually',
                button: { label: 'Buy now' },
                highlight: true,
              },
              {
                id: 'enterprise',
                title: 'Enterprise',
                description: 'For large organizations.',
                price: 'Custom',
                button: { label: 'Contact sales', color: 'neutral' },
              },
            ] as any
          "
          :sections="
            [
              {
                title: 'Features',
                features: [
                  {
                    title: 'Number of developers',
                    tiers: { solo: '1', team: '5', enterprise: 'Unlimited' },
                  },
                  { title: 'Projects', tiers: { solo: true, team: true, enterprise: true } },
                  {
                    title: 'GitHub repository access',
                    tiers: { solo: true, team: true, enterprise: true },
                  },
                  {
                    title: 'Updates',
                    tiers: {
                      solo: 'Patch & minor',
                      team: 'All updates',
                      enterprise: 'All updates',
                    },
                  },
                  {
                    title: 'Support',
                    tiers: { solo: 'Community', team: 'Priority', enterprise: '24/7' },
                  },
                ],
              },
              {
                title: 'Security',
                features: [
                  { title: 'SSO', tiers: { solo: false, team: true, enterprise: true } },
                  { title: 'Audit logs', tiers: { solo: false, team: true, enterprise: true } },
                  {
                    title: 'Custom security review',
                    tiers: { solo: false, team: false, enterprise: true },
                  },
                ],
              },
            ] as any
          "
        >
        </UPricingTable>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Tiers">
      <DocsDemo theme="pricingTable" :props="demo1" v-slot="{ props }">
        <UPricingTable v-bind="props"></UPricingTable>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Sections">
      <DocsDemo theme="pricingTable" :props="demo2" v-slot="{ props }">
        <UPricingTable v-bind="props"></UPricingTable>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With slots">
      <DocsDemo v-slot="{ props }">
        <PricingTableSlotsExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
