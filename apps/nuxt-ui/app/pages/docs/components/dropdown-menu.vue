<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import DropdownMenuCheckboxItemsExample from "~/docs/examples/dropdown-menu/DropdownMenuCheckboxItemsExample.vue";
import DropdownMenuColorItemsExample from "~/docs/examples/dropdown-menu/DropdownMenuColorItemsExample.vue";
import DropdownMenuContentWidthExample from "~/docs/examples/dropdown-menu/DropdownMenuContentWidthExample.vue";
import DropdownMenuCustomSlotExample from "~/docs/examples/dropdown-menu/DropdownMenuCustomSlotExample.vue";
import DropdownMenuFilterFieldsExample from "~/docs/examples/dropdown-menu/DropdownMenuFilterFieldsExample.vue";
import DropdownMenuFilterItemsExample from "~/docs/examples/dropdown-menu/DropdownMenuFilterItemsExample.vue";
import DropdownMenuIgnoreFilterExample from "~/docs/examples/dropdown-menu/DropdownMenuIgnoreFilterExample.vue";
import DropdownMenuOpenExample from "~/docs/examples/dropdown-menu/DropdownMenuOpenExample.vue";
import DropdownMenuSwitchItemsExample from "~/docs/examples/dropdown-menu/DropdownMenuSwitchItemsExample.vue";
const demo1 = {
  items: [
    [
      {
        label: "Benjamin",
        avatar: { src: "https://github.com/benjamincanac.png", loading: "lazy" },
        type: "label",
      },
    ],
    [
      { label: "Profile", icon: "i-lucide-user" },
      { label: "Billing", icon: "i-lucide-credit-card" },
      { label: "Settings", icon: "i-lucide-cog", kbds: [","] },
      { label: "Keyboard shortcuts", icon: "i-lucide-monitor" },
    ],
    [
      {
        label: "Team",
        icon: "i-lucide-users",
        filter: { placeholder: "Search members..." },
        children: [
          [
            {
              label: "benjamincanac",
              avatar: { src: "https://github.com/benjamincanac.png", loading: "lazy" },
            },
            {
              label: "HugoRCD",
              avatar: { src: "https://github.com/HugoRCD.png", loading: "lazy" },
            },
            { label: "atinux", avatar: { src: "https://github.com/atinux.png", loading: "lazy" } },
            { label: "romhml", avatar: { src: "https://github.com/romhml.png", loading: "lazy" } },
            {
              label: "sandros94",
              avatar: { src: "https://github.com/sandros94.png", loading: "lazy" },
            },
            {
              label: "J-Michalek",
              avatar: { src: "https://github.com/J-Michalek.png", loading: "lazy" },
            },
            { label: "hywax", avatar: { src: "https://github.com/hywax.png", loading: "lazy" } },
          ],
        ],
      },
      {
        label: "Invite users",
        icon: "i-lucide-user-plus",
        children: [
          [
            { label: "Email", icon: "i-lucide-mail" },
            { label: "Message", icon: "i-lucide-message-square" },
          ],
          [
            {
              label: "More",
              icon: "i-lucide-circle-plus",
              children: [
                {
                  label: "Import from Slack",
                  icon: "i-simple-icons-slack",
                  to: "https://slack.com",
                  target: "_blank",
                },
                { label: "Import from Trello", icon: "i-simple-icons-trello" },
                { label: "Import from Asana", icon: "i-simple-icons-asana" },
              ],
            },
          ],
        ],
      },
      { label: "New team", icon: "i-lucide-plus", kbds: ["meta", "n"] },
    ],
    [
      {
        label: "GitHub",
        icon: "i-simple-icons-github",
        to: "https://github.com/nuxt/ui",
        target: "_blank",
      },
      { label: "Support", icon: "i-lucide-life-buoy", to: "/docs/components/dropdown-menu" },
      { label: "API", icon: "i-lucide-cloud", disabled: true },
    ],
    [{ label: "Logout", icon: "i-lucide-log-out", color: "error", kbds: ["shift", "meta", "q"] }],
  ],
};
const demo2 = {
  items: [
    [
      {
        label: "Benjamin",
        avatar: { src: "https://github.com/benjamincanac.png", loading: "lazy" },
        type: "label",
      },
    ],
    [
      { label: "Profile", icon: "i-lucide-user" },
      { label: "Billing", icon: "i-lucide-credit-card" },
      { label: "Settings", icon: "i-lucide-cog", kbds: [","] },
      { label: "Keyboard shortcuts", icon: "i-lucide-monitor" },
    ],
    [
      { label: "Team", icon: "i-lucide-users" },
      {
        label: "Invite users",
        icon: "i-lucide-user-plus",
        children: [
          [
            { label: "Email", icon: "i-lucide-mail" },
            { label: "Message", icon: "i-lucide-message-square" },
          ],
          [
            {
              label: "More",
              icon: "i-lucide-circle-plus",
              children: [
                {
                  label: "Import from Slack",
                  icon: "i-simple-icons-slack",
                  to: "https://slack.com",
                  target: "_blank",
                },
                { label: "Import from Trello", icon: "i-simple-icons-trello" },
                { label: "Import from Asana", icon: "i-simple-icons-asana" },
              ],
            },
          ],
        ],
      },
      { label: "New team", icon: "i-lucide-plus", kbds: ["meta", "n"] },
    ],
    [
      {
        label: "GitHub",
        icon: "i-simple-icons-github",
        to: "https://github.com/nuxt/ui",
        target: "_blank",
      },
      { label: "Support", icon: "i-lucide-life-buoy", to: "/docs/components/dropdown-menu" },
      { label: "API", icon: "i-lucide-cloud", disabled: true },
    ],
    [{ label: "Logout", icon: "i-lucide-log-out", kbds: ["shift", "meta", "q"] }],
  ],
  ui: { content: "w-48" },
};
const demo3 = {
  items: [
    { label: "Profile", icon: "i-lucide-user" },
    { label: "Billing", icon: "i-lucide-credit-card" },
    { label: "Settings", icon: "i-lucide-cog" },
  ],
  content: { align: "start", side: "bottom", sideOffset: 8 },
  ui: { content: "w-48" },
};
const demo4 = {
  filter: { icon: "i-lucide-search" },
  items: [
    { label: "Profile", icon: "i-lucide-user" },
    { label: "Billing", icon: "i-lucide-credit-card" },
    { label: "Settings", icon: "i-lucide-cog" },
    { label: "Team", icon: "i-lucide-users" },
    { label: "Invite users", icon: "i-lucide-user-plus" },
    { label: "New team", icon: "i-lucide-plus" },
  ],
  content: { align: "start" },
  ui: { content: "w-48" },
};
const demo5 = {
  arrow: true,
  items: [
    { label: "Profile", icon: "i-lucide-user" },
    { label: "Billing", icon: "i-lucide-credit-card" },
    { label: "Settings", icon: "i-lucide-cog" },
  ],
  ui: { content: "w-48" },
};
const demo6 = {
  size: "xl",
  items: [
    { label: "Profile", icon: "i-lucide-user" },
    { label: "Billing", icon: "i-lucide-credit-card" },
    { label: "Settings", icon: "i-lucide-cog" },
  ],
  content: { align: "start" },
  ui: { content: "w-48" },
};
const demo7 = {
  modal: false,
  items: [
    { label: "Profile", icon: "i-lucide-user" },
    { label: "Billing", icon: "i-lucide-credit-card" },
    { label: "Settings", icon: "i-lucide-cog" },
  ],
  ui: { content: "w-48" },
};
const demo8 = {
  disabled: true,
  items: [
    { label: "Profile", icon: "i-lucide-user" },
    { label: "Billing", icon: "i-lucide-credit-card" },
    { label: "Settings", icon: "i-lucide-cog" },
  ],
  ui: { content: "w-48" },
};
</script>
<template>
  <DocsPage slug="dropdown-menu">
    <DocsSection title="Usage">
      <DocsDemo theme="dropdownMenu" :props="demo1" v-slot="{ props }">
        <UDropdownMenu v-bind="props"
          ><UButton icon="i-lucide-menu" color="neutral" variant="outline"></UButton
        ></UDropdownMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Items">
      <DocsDemo theme="dropdownMenu" :props="demo2" v-slot="{ props }">
        <UDropdownMenu v-bind="props"
          ><UButton icon="i-lucide-menu" color="neutral" variant="outline"></UButton
        ></UDropdownMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Content">
      <DocsDemo
        theme="dropdownMenu"
        :props="demo3"
        :controls="[
          { key: 'content.align', label: 'content.align', items: ['start', 'center', 'end'] },
          { key: 'content.side', label: 'content.side', items: ['right', 'left', 'top', 'bottom'] },
          { key: 'content.sideOffset', label: 'content.sideOffset' },
        ]"
        v-slot="{ props }"
      >
        <UDropdownMenu v-bind="props"
          ><UButton label="Open" icon="i-lucide-menu" color="neutral" variant="outline"></UButton
        ></UDropdownMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Filter">
      <DocsDemo theme="dropdownMenu" :props="demo4" v-slot="{ props }">
        <UDropdownMenu v-bind="props"
          ><UButton label="Open" icon="i-lucide-menu" color="neutral" variant="outline"></UButton
        ></UDropdownMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Arrow">
      <DocsDemo theme="dropdownMenu" :props="demo5" v-slot="{ props }">
        <UDropdownMenu v-bind="props"
          ><UButton label="Open" icon="i-lucide-menu" color="neutral" variant="outline"></UButton
        ></UDropdownMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Size">
      <DocsDemo
        theme="dropdownMenu"
        :props="demo6"
        :controls="[{ key: 'size', label: 'size' }]"
        v-slot="{ props }"
      >
        <UDropdownMenu v-bind="props"
          ><UButton
            size="xl"
            label="Open"
            icon="i-lucide-menu"
            color="neutral"
            variant="outline"
          ></UButton
        ></UDropdownMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Modal">
      <DocsDemo
        theme="dropdownMenu"
        :props="demo7"
        :controls="[{ key: 'modal', label: 'modal' }]"
        v-slot="{ props }"
      >
        <UDropdownMenu v-bind="props"
          ><UButton label="Open" icon="i-lucide-menu" color="neutral" variant="outline"></UButton
        ></UDropdownMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Disabled">
      <DocsDemo
        theme="dropdownMenu"
        :props="demo8"
        :controls="[{ key: 'disabled', label: 'disabled' }]"
        v-slot="{ props }"
      >
        <UDropdownMenu v-bind="props"
          ><UButton label="Open" icon="i-lucide-menu" color="neutral" variant="outline"></UButton
        ></UDropdownMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With checkbox items">
      <DocsDemo v-slot="{ props }">
        <DropdownMenuCheckboxItemsExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With color items">
      <DocsDemo v-slot="{ props }">
        <DropdownMenuColorItemsExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With filter items">
      <DocsDemo v-slot="{ props }">
        <DropdownMenuFilterItemsExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Control open state">
      <DocsDemo v-slot="{ props }">
        <DropdownMenuOpenExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With custom slot">
      <DocsDemo v-slot="{ props }">
        <DropdownMenuCustomSlotExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With switch in items">
      <DocsDemo v-slot="{ props }">
        <DropdownMenuSwitchItemsExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With ignore filter">
      <DocsDemo v-slot="{ props }">
        <DropdownMenuIgnoreFilterExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With filter fields">
      <DocsDemo v-slot="{ props }">
        <DropdownMenuFilterFieldsExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With trigger content width">
      <DocsDemo v-slot="{ props }">
        <DropdownMenuContentWidthExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
