<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import AvatarGroupChipExample from "~/docs/examples/avatar-group/AvatarGroupChipExample.vue";
import AvatarGroupLinkExample from "~/docs/examples/avatar-group/AvatarGroupLinkExample.vue";
import AvatarGroupMaskExample from "~/docs/examples/avatar-group/AvatarGroupMaskExample.vue";
import AvatarGroupTooltipExample from "~/docs/examples/avatar-group/AvatarGroupTooltipExample.vue";
const demo1 = { size: "xl" };
const demo2 = { max: 2 };
const demo3 = { color: "primary" };
</script>
<template>
  <DocsPage slug="avatar-group">
    <DocsSection title="Usage">
      <DocsDemo theme="avatarGroup" v-slot="{ props }">
        <UAvatarGroup v-bind="props"
          ><UAvatar src="https://github.com/benjamincanac.png" alt="Benjamin Canac"></UAvatar>
          <UAvatar src="https://github.com/HugoRCD.png" alt="Hugo Richard"></UAvatar>
          <UAvatar src="https://github.com/atinux.png" alt="Sébastien Chopin"></UAvatar
        ></UAvatarGroup>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Size">
      <DocsDemo
        theme="avatarGroup"
        :props="demo1"
        :controls="[{ key: 'size', label: 'size' }]"
        v-slot="{ props }"
      >
        <UAvatarGroup v-bind="props"
          ><UAvatar
            src="https://github.com/benjamincanac.png"
            alt="Benjamin Canac"
            loading="lazy"
          ></UAvatar>
          <UAvatar src="https://github.com/HugoRCD.png" alt="Hugo Richard" loading="lazy"></UAvatar>
          <UAvatar
            src="https://github.com/atinux.png"
            alt="Sébastien Chopin"
            loading="lazy"
          ></UAvatar
        ></UAvatarGroup>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Max">
      <DocsDemo
        theme="avatarGroup"
        :props="demo2"
        :controls="[{ key: 'max', label: 'max' }]"
        v-slot="{ props }"
      >
        <UAvatarGroup v-bind="props"
          ><UAvatar
            src="https://github.com/benjamincanac.png"
            alt="Benjamin Canac"
            loading="lazy"
          ></UAvatar>
          <UAvatar src="https://github.com/HugoRCD.png" alt="Hugo Richard" loading="lazy"></UAvatar>
          <UAvatar
            src="https://github.com/atinux.png"
            alt="Sébastien Chopin"
            loading="lazy"
          ></UAvatar
        ></UAvatarGroup>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Color">
      <DocsDemo
        theme="avatarGroup"
        :props="demo3"
        :controls="[{ key: 'color', label: 'color' }]"
        v-slot="{ props }"
      >
        <UAvatarGroup v-bind="props"
          ><UAvatar alt="Benjamin Canac"></UAvatar>
          <UAvatar alt="Hugo Richard"></UAvatar>
          <UAvatar alt="Sébastien Chopin"></UAvatar
        ></UAvatarGroup>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With tooltip">
      <DocsDemo v-slot="{ props }">
        <AvatarGroupTooltipExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With chip">
      <DocsDemo v-slot="{ props }">
        <AvatarGroupChipExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With link">
      <DocsDemo v-slot="{ props }">
        <AvatarGroupLinkExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With mask">
      <DocsDemo v-slot="{ props }">
        <AvatarGroupMaskExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
