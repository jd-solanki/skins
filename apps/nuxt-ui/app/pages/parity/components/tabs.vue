<script setup lang="ts">
const sections = [
  {
    label: "Overview",
    value: "overview",
    description:
      "View your key metrics and recent project activity. Track progress across all your active projects.",
    text: "You have 12 active projects and 3 pending tasks.",
  },
  {
    label: "Analytics",
    value: "analytics",
    description:
      "Track performance and user engagement metrics. Monitor trends and identify growth opportunities.",
    text: "Page views are up 25% compared to last month.",
  },
  {
    label: "Reports",
    value: "reports",
    description:
      "Generate and download your detailed reports. Export data in multiple formats for analysis.",
    text: "You have 5 reports ready and available to export.",
  },
  {
    label: "Settings",
    value: "settings",
    description:
      "Manage your account preferences and options. Customize your experience to fit your needs.",
    text: "Configure notifications, security, and themes.",
  },
];
const account = [
  { label: "Account", content: "Make changes to your account here." },
  { label: "Password", content: "Change your password here." },
  { label: "Notifications", content: "Choose what you hear about." },
];
</script>

<template>
  <ParityPage slug="tabs">
    <ParityExample name="Demo" docs="tabs-demo">
      <UTabs :items="sections" default-value="overview" class="w-[400px]">
        <template #content="{ item }">
          <UCard
            :title="item.label"
            :description="item.description"
            :ui="{ body: 'text-sm text-muted-foreground' }"
          >
            {{ item.text }}
          </UCard>
        </template>
      </UTabs>
    </ParityExample>
    <ParityExample name="Line" docs="tabs-line">
      <UTabs
        variant="link"
        :items="[{ label: 'Overview' }, { label: 'Analytics' }, { label: 'Reports' }]"
        :content="false"
      />
    </ParityExample>
    <ParityExample name="Vertical" docs="tabs-vertical">
      <UTabs orientation="vertical" :items="account" :content="false" />
    </ParityExample>
    <ParityExample name="Disabled" docs="tabs-disabled">
      <UTabs :items="[{ label: 'Home' }, { label: 'Disabled', disabled: true }]" :content="false" />
    </ParityExample>
    <ParityExample name="Icons" docs="tabs-icons">
      <UTabs
        :items="[
          { label: 'Preview', icon: 'i-lucide-app-window' },
          { label: 'Code', icon: 'i-lucide-code' },
        ]"
        :content="false"
      />
    </ParityExample>
    <ParityExample name="Vertical With Content">
      <UTabs orientation="vertical" :items="account" />
    </ParityExample>
    <ParityExample name="Vertical Line">
      <UTabs orientation="vertical" variant="link" :items="account" :content="false" />
    </ParityExample>
  </ParityPage>
</template>
