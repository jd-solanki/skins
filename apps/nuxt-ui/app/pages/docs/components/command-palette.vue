<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import CommandPaletteCustomSlotExample from "~/docs/examples/command-palette/CommandPaletteCustomSlotExample.vue";
import CommandPaletteFetchExample from "~/docs/examples/command-palette/CommandPaletteFetchExample.vue";
import CommandPaletteFooterSlotExample from "~/docs/examples/command-palette/CommandPaletteFooterSlotExample.vue";
import CommandPaletteFuseExample from "~/docs/examples/command-palette/CommandPaletteFuseExample.vue";
import CommandPaletteIgnoreFilterExample from "~/docs/examples/command-palette/CommandPaletteIgnoreFilterExample.vue";
import CommandPaletteItemsChildrenExample from "~/docs/examples/command-palette/CommandPaletteItemsChildrenExample.vue";
import CommandPaletteOpenExample from "~/docs/examples/command-palette/CommandPaletteOpenExample.vue";
import CommandPalettePostFilterExample from "~/docs/examples/command-palette/CommandPalettePostFilterExample.vue";
import CommandPaletteSearchTermExample from "~/docs/examples/command-palette/CommandPaletteSearchTermExample.vue";
import CommandPaletteSelectExample from "~/docs/examples/command-palette/CommandPaletteSelectExample.vue";
import CommandPaletteVirtualizeExample from "~/docs/examples/command-palette/CommandPaletteVirtualizeExample.vue";
import DrawerCommandPaletteExample from "~/docs/examples/drawer/DrawerCommandPaletteExample.vue";
import ModalCommandPaletteExample from "~/docs/examples/modal/ModalCommandPaletteExample.vue";
import PopoverCommandPaletteExample from "~/docs/examples/popover/PopoverCommandPaletteExample.vue";
const demo1 = {
  modelValue: {},
  autofocus: false,
  groups: [
    {
      id: "users",
      label: "Users",
      items: [
        {
          label: "Benjamin Canac",
          suffix: "benjamincanac",
          avatar: { src: "https://github.com/benjamincanac.png", loading: "lazy" },
        },
        {
          label: "Hugo Richard",
          suffix: "HugoRCD",
          avatar: { src: "https://github.com/HugoRCD.png", loading: "lazy" },
        },
        {
          label: "Sébastien Chopin",
          suffix: "atinux",
          avatar: { src: "https://github.com/atinux.png", loading: "lazy" },
        },
        {
          label: "Romain Hamel",
          suffix: "romhml",
          avatar: { src: "https://github.com/romhml.png", loading: "lazy" },
        },
        {
          label: "Sandro Circi",
          suffix: "sandros94",
          avatar: { src: "https://github.com/sandros94.png", loading: "lazy" },
        },
        {
          label: "Jakub Michálek",
          suffix: "J-Michalek",
          avatar: { src: "https://github.com/J-Michalek.png", loading: "lazy" },
        },
        {
          label: "Alex",
          suffix: "hywax",
          avatar: { src: "https://github.com/hywax.png", loading: "lazy" },
        },
        {
          label: "Maxime Pauvert",
          suffix: "maximepvrt",
          avatar: { src: "https://github.com/maximepvrt.png", loading: "lazy" },
        },
      ],
    },
  ],
  class: "flex-1 h-80",
};
const demo2 = {
  modelValue: {},
  autofocus: false,
  groups: [
    {
      id: "users",
      label: "Users",
      items: [
        {
          label: "Benjamin Canac",
          suffix: "benjamincanac",
          avatar: { src: "https://github.com/benjamincanac.png", loading: "lazy" },
        },
        {
          label: "Hugo Richard",
          suffix: "HugoRCD",
          avatar: { src: "https://github.com/HugoRCD.png", loading: "lazy" },
        },
        {
          label: "Sébastien Chopin",
          suffix: "atinux",
          avatar: { src: "https://github.com/atinux.png", loading: "lazy" },
        },
        {
          label: "Romain Hamel",
          suffix: "romhml",
          avatar: { src: "https://github.com/romhml.png", loading: "lazy" },
        },
        {
          label: "Sandro Circi",
          suffix: "sandros94",
          avatar: { src: "https://github.com/sandros94.png", loading: "lazy" },
        },
        {
          label: "Jakub Michálek",
          suffix: "J-Michalek",
          avatar: { src: "https://github.com/J-Michalek.png", loading: "lazy" },
        },
        {
          label: "Alex",
          suffix: "hywax",
          avatar: { src: "https://github.com/hywax.png", loading: "lazy" },
        },
        {
          label: "Maxime Pauvert",
          suffix: "maximepvrt",
          avatar: { src: "https://github.com/maximepvrt.png", loading: "lazy" },
        },
      ],
    },
  ],
  class: "flex-1",
};
const demo3 = {
  multiple: true,
  autofocus: false,
  modelValue: [],
  groups: [
    {
      id: "users",
      label: "Users",
      items: [
        {
          label: "Benjamin Canac",
          suffix: "benjamincanac",
          avatar: { src: "https://github.com/benjamincanac.png", loading: "lazy" },
        },
        {
          label: "Hugo Richard",
          suffix: "HugoRCD",
          avatar: { src: "https://github.com/HugoRCD.png", loading: "lazy" },
        },
        {
          label: "Sébastien Chopin",
          suffix: "atinux",
          avatar: { src: "https://github.com/atinux.png", loading: "lazy" },
        },
        {
          label: "Romain Hamel",
          suffix: "romhml",
          avatar: { src: "https://github.com/romhml.png", loading: "lazy" },
        },
        {
          label: "Sandro Circi",
          suffix: "sandros94",
          avatar: { src: "https://github.com/sandros94.png", loading: "lazy" },
        },
        {
          label: "Jakub Michálek",
          suffix: "J-Michalek",
          avatar: { src: "https://github.com/J-Michalek.png", loading: "lazy" },
        },
        {
          label: "Alex",
          suffix: "hywax",
          avatar: { src: "https://github.com/hywax.png", loading: "lazy" },
        },
        {
          label: "Maxime Pauvert",
          suffix: "maximepvrt",
          avatar: { src: "https://github.com/maximepvrt.png", loading: "lazy" },
        },
      ],
    },
  ],
  class: "flex-1",
};
const demo4 = {
  autofocus: false,
  placeholder: "Search an app...",
  groups: [
    {
      id: "apps",
      items: [
        { label: "Calendar", icon: "i-lucide-calendar" },
        { label: "Music", icon: "i-lucide-music" },
        { label: "Maps", icon: "i-lucide-map" },
      ],
    },
  ],
  class: "flex-1",
};
const demo5 = {
  autofocus: false,
  size: "xl",
  groups: [
    {
      id: "apps",
      items: [
        { label: "Calendar", icon: "i-lucide-calendar" },
        { label: "Music", icon: "i-lucide-music" },
        { label: "Maps", icon: "i-lucide-map" },
      ],
    },
  ],
  class: "flex-1",
};
const demo6 = {
  autofocus: false,
  icon: "i-lucide-box",
  groups: [
    {
      id: "apps",
      items: [
        { label: "Calendar", icon: "i-lucide-calendar" },
        { label: "Music", icon: "i-lucide-music" },
        { label: "Maps", icon: "i-lucide-map" },
      ],
    },
  ],
  class: "flex-1",
};
const demo7 = {
  multiple: true,
  autofocus: false,
  modelValue: [
    {
      label: "Benjamin Canac",
      suffix: "benjamincanac",
      avatar: { src: "https://github.com/benjamincanac.png", loading: "lazy" },
    },
  ],
  selectedIcon: "i-lucide-circle-check",
  groups: [
    {
      id: "users",
      label: "Users",
      items: [
        {
          label: "Benjamin Canac",
          suffix: "benjamincanac",
          avatar: { src: "https://github.com/benjamincanac.png", loading: "lazy" },
        },
        {
          label: "Hugo Richard",
          suffix: "HugoRCD",
          avatar: { src: "https://github.com/HugoRCD.png", loading: "lazy" },
        },
        {
          label: "Sébastien Chopin",
          suffix: "atinux",
          avatar: { src: "https://github.com/atinux.png", loading: "lazy" },
        },
        {
          label: "Romain Hamel",
          suffix: "romhml",
          avatar: { src: "https://github.com/romhml.png", loading: "lazy" },
        },
        {
          label: "Sandro Circi",
          suffix: "sandros94",
          avatar: { src: "https://github.com/sandros94.png", loading: "lazy" },
        },
        {
          label: "Jakub Michálek",
          suffix: "J-Michalek",
          avatar: { src: "https://github.com/J-Michalek.png", loading: "lazy" },
        },
        {
          label: "Alex",
          suffix: "hywax",
          avatar: { src: "https://github.com/hywax.png", loading: "lazy" },
        },
        {
          label: "Maxime Pauvert",
          suffix: "maximepvrt",
          avatar: { src: "https://github.com/maximepvrt.png", loading: "lazy" },
        },
      ],
    },
  ],
  class: "flex-1",
};
const demo8 = {
  autofocus: false,
  trailingIcon: "i-lucide-arrow-right",
  groups: [
    {
      id: "actions",
      items: [
        {
          label: "Share",
          icon: "i-lucide-share",
          children: [
            { label: "Email", icon: "i-lucide-mail" },
            { label: "Copy", icon: "i-lucide-copy" },
            { label: "Link", icon: "i-lucide-link" },
          ],
        },
      ],
    },
  ],
  class: "flex-1",
};
const demo9 = {
  autofocus: false,
  loading: true,
  groups: [
    {
      id: "apps",
      items: [
        { label: "Calendar", icon: "i-lucide-calendar" },
        { label: "Music", icon: "i-lucide-music" },
        { label: "Maps", icon: "i-lucide-map" },
      ],
    },
  ],
  class: "flex-1",
};
const demo10 = {
  autofocus: false,
  loading: true,
  loadingIcon: "i-lucide-loader",
  groups: [
    {
      id: "apps",
      items: [
        { label: "Calendar", icon: "i-lucide-calendar" },
        { label: "Music", icon: "i-lucide-music" },
        { label: "Maps", icon: "i-lucide-map" },
      ],
    },
  ],
  class: "flex-1",
};
const demo11 = {
  autofocus: false,
  close: true,
  groups: [
    {
      id: "apps",
      items: [
        { label: "Calendar", icon: "i-lucide-calendar" },
        { label: "Music", icon: "i-lucide-music" },
        { label: "Maps", icon: "i-lucide-map" },
      ],
    },
  ],
  class: "flex-1",
};
const demo12 = {
  autofocus: false,
  close: { color: "primary", variant: "outline", class: "rounded-full" },
  groups: [
    {
      id: "apps",
      items: [
        { label: "Calendar", icon: "i-lucide-calendar" },
        { label: "Music", icon: "i-lucide-music" },
        { label: "Maps", icon: "i-lucide-map" },
      ],
    },
  ],
  class: "flex-1",
};
const demo13 = {
  autofocus: false,
  close: true,
  closeIcon: "i-lucide-arrow-right",
  groups: [
    {
      id: "apps",
      items: [
        { label: "Calendar", icon: "i-lucide-calendar" },
        { label: "Music", icon: "i-lucide-music" },
        { label: "Maps", icon: "i-lucide-map" },
      ],
    },
  ],
  class: "flex-1",
};
const demo14 = {
  autofocus: false,
  back: { color: "primary" },
  groups: [
    {
      id: "actions",
      items: [
        {
          label: "Share",
          icon: "i-lucide-share",
          children: [
            { label: "Email", icon: "i-lucide-mail" },
            { label: "Copy", icon: "i-lucide-copy" },
            { label: "Link", icon: "i-lucide-link" },
          ],
        },
      ],
    },
  ],
  class: "flex-1",
};
const demo15 = {
  autofocus: false,
  back: true,
  backIcon: "i-lucide-house",
  groups: [
    {
      id: "actions",
      items: [
        {
          label: "Share",
          icon: "i-lucide-share",
          children: [
            { label: "Email", icon: "i-lucide-mail" },
            { label: "Copy", icon: "i-lucide-copy" },
            { label: "Link", icon: "i-lucide-link" },
          ],
        },
      ],
    },
  ],
  class: "flex-1",
};
const demo16 = {
  autofocus: false,
  disabled: true,
  groups: [
    {
      id: "apps",
      items: [
        { label: "Calendar", icon: "i-lucide-calendar" },
        { label: "Music", icon: "i-lucide-music" },
        { label: "Maps", icon: "i-lucide-map" },
      ],
    },
  ],
  class: "flex-1",
};
const demo17 = { autofocus: false };
const demo18 = { autofocus: false };
const demo19 = { autofocus: false };
const demo20 = { autofocus: false };
const demo21 = { autofocus: false };
const demo22 = { autofocus: false };
const demo23 = { autofocus: false };
const demo24 = { autofocus: false };
const demo25 = { autofocus: false };
const demo26 = { autofocus: false };
const demo27 = { autofocus: false };
const demo28 = { autofocus: false };
const demo29 = { autofocus: false };
const demo30 = { autofocus: false };
</script>
<template>
  <DocsPage slug="command-palette">
    <DocsSection title="Usage">
      <DocsDemo theme="commandPalette" :props="demo1" frame-class="!p-0" v-slot="{ props }">
        <UCommandPalette v-bind="props"></UCommandPalette>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Groups">
      <DocsDemo theme="commandPalette" :props="demo2" frame-class="!p-0" v-slot="{ props }">
        <UCommandPalette v-bind="props"></UCommandPalette>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Multiple">
      <DocsDemo theme="commandPalette" :props="demo3" frame-class="!p-0" v-slot="{ props }">
        <UCommandPalette v-bind="props"></UCommandPalette>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Placeholder">
      <DocsDemo
        theme="commandPalette"
        :props="demo4"
        :controls="[{ key: 'placeholder', label: 'placeholder' }]"
        frame-class="!p-0"
        v-slot="{ props }"
      >
        <UCommandPalette v-bind="props"></UCommandPalette>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Size">
      <DocsDemo
        theme="commandPalette"
        :props="demo5"
        :controls="[{ key: 'size', label: 'size' }]"
        frame-class="!p-0"
        v-slot="{ props }"
      >
        <UCommandPalette v-bind="props"></UCommandPalette>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Icon">
      <DocsDemo
        theme="commandPalette"
        :props="demo6"
        :controls="[{ key: 'icon', label: 'icon' }]"
        frame-class="!p-0"
        v-slot="{ props }"
      >
        <UCommandPalette v-bind="props"></UCommandPalette>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Selected Icon">
      <DocsDemo
        theme="commandPalette"
        :props="demo7"
        :controls="[{ key: 'selectedIcon', label: 'selectedIcon' }]"
        frame-class="!p-0"
        v-slot="{ props }"
      >
        <UCommandPalette v-bind="props"></UCommandPalette>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Trailing Icon">
      <DocsDemo
        theme="commandPalette"
        :props="demo8"
        :controls="[{ key: 'trailingIcon', label: 'trailingIcon' }]"
        frame-class="!p-0"
        v-slot="{ props }"
      >
        <UCommandPalette v-bind="props"></UCommandPalette>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Loading">
      <DocsDemo
        theme="commandPalette"
        :props="demo9"
        :controls="[{ key: 'loading', label: 'loading' }]"
        frame-class="!p-0"
        v-slot="{ props }"
      >
        <UCommandPalette v-bind="props"></UCommandPalette>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Loading Icon">
      <DocsDemo
        theme="commandPalette"
        :props="demo10"
        :controls="[
          { key: 'loading', label: 'loading' },
          { key: 'loadingIcon', label: 'loadingIcon' },
        ]"
        frame-class="!p-0"
        v-slot="{ props }"
      >
        <UCommandPalette v-bind="props"></UCommandPalette>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Close">
      <DocsDemo theme="commandPalette" :props="demo11" frame-class="!p-0" v-slot="{ props }">
        <UCommandPalette v-bind="props"></UCommandPalette>
      </DocsDemo>
      <DocsDemo
        theme="commandPalette"
        :props="demo12"
        :controls="[{ key: 'close.class', label: 'close.class' }]"
        frame-class="!p-0"
        v-slot="{ props }"
      >
        <UCommandPalette v-bind="props"></UCommandPalette>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Close Icon">
      <DocsDemo
        theme="commandPalette"
        :props="demo13"
        :controls="[{ key: 'closeIcon', label: 'closeIcon' }]"
        frame-class="!p-0"
        v-slot="{ props }"
      >
        <UCommandPalette v-bind="props"></UCommandPalette>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Back">
      <DocsDemo theme="commandPalette" :props="demo14" frame-class="!p-0" v-slot="{ props }">
        <UCommandPalette v-bind="props"></UCommandPalette>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Back Icon">
      <DocsDemo
        theme="commandPalette"
        :props="demo15"
        :controls="[{ key: 'backIcon', label: 'backIcon' }]"
        frame-class="!p-0"
        v-slot="{ props }"
      >
        <UCommandPalette v-bind="props"></UCommandPalette>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Disabled">
      <DocsDemo
        theme="commandPalette"
        :props="demo16"
        :controls="[{ key: 'disabled', label: 'disabled' }]"
        frame-class="!p-0"
        v-slot="{ props }"
      >
        <UCommandPalette v-bind="props"></UCommandPalette>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Control selected item(s)">
      <DocsDemo :props="demo17" frame-class="!p-0" v-slot="{ props }">
        <CommandPaletteSelectExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Control search term">
      <DocsDemo :props="demo18" frame-class="!p-0" v-slot="{ props }">
        <CommandPaletteSearchTermExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With children in items">
      <DocsDemo :props="demo19" frame-class="!p-0" v-slot="{ props }">
        <CommandPaletteItemsChildrenExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With fetched items">
      <DocsDemo :props="demo20" frame-class="!p-0" v-slot="{ props }">
        <CommandPaletteFetchExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With ignore filter">
      <DocsDemo :props="demo21" frame-class="!p-0" v-slot="{ props }">
        <CommandPaletteIgnoreFilterExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With post-filtered items">
      <DocsDemo :props="demo22" frame-class="!p-0" v-slot="{ props }">
        <CommandPalettePostFilterExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With custom fuse search">
      <DocsDemo :props="demo23" frame-class="!p-0" v-slot="{ props }">
        <CommandPaletteFuseExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With virtualization">
      <DocsDemo :props="demo24" frame-class="!p-0" v-slot="{ props }">
        <CommandPaletteVirtualizeExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Within a Popover">
      <DocsDemo :props="demo25" v-slot="{ props }">
        <PopoverCommandPaletteExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Within a Modal">
      <DocsDemo :props="demo26" v-slot="{ props }">
        <ModalCommandPaletteExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Within a Drawer">
      <DocsDemo :props="demo27" v-slot="{ props }">
        <DrawerCommandPaletteExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Listen open state">
      <DocsDemo :props="demo28" v-slot="{ props }">
        <CommandPaletteOpenExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With footer slot">
      <DocsDemo :props="demo29" frame-class="!p-0" v-slot="{ props }">
        <CommandPaletteFooterSlotExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With custom slot">
      <DocsDemo :props="demo30" frame-class="!p-0" v-slot="{ props }">
        <CommandPaletteCustomSlotExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
