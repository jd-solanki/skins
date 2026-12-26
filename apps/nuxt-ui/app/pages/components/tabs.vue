<script setup lang="ts">
const views = [
  { label: "Overview", content: "You have 12 active projects." },
  { label: "Analytics", content: "Page views are up 25%." },
  { label: "Reports", content: "You have 5 reports ready to export." },
  { label: "Settings", content: "Configure notifications and themes." },
];
const settings = [
  { label: "Account", content: "Make changes to your account here." },
  { label: "Password", content: "Change your password here." },
  { label: "Notifications", content: "Choose what you hear about." },
];
</script>

<template>
  <ComponentPage slug="tabs">
    <Example name="Default">
      <UTabs :items="views" class="w-[400px]" />
    </Example>
    <Example name="Line">
      <UTabs variant="link" :items="views.slice(0, 3)" :content="false" />
    </Example>
    <Example name="Vertical">
      <UTabs orientation="vertical" :items="settings" />
    </Example>
    <Example name="Vertical Line">
      <UTabs orientation="vertical" variant="link" :items="settings" :content="false" />
    </Example>
    <Example name="Disabled">
      <UTabs :items="[{ label: 'Home' }, { label: 'Disabled', disabled: true }]" :content="false" />
    </Example>
    <Example name="Icons">
      <UTabs
        :items="[
          { label: 'Preview', icon: 'i-lucide-app-window' },
          { label: 'Code', icon: 'i-lucide-code' },
        ]"
        :content="false"
      />
    </Example>
  </ComponentPage>
</template>
