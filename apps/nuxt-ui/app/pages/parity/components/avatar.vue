<script setup lang="ts">
import type { DropdownMenuItem } from "@nuxt/ui";

const shadcn = { src: "https://github.com/shadcn.png", alt: "@shadcn", text: "CN" };
const maxleiter = { src: "https://github.com/maxleiter.png", alt: "@maxleiter", text: "LR" };
const evilrabbit = { src: "https://github.com/evilrabbit.png", alt: "@evilrabbit", text: "ER" };
const members = [shadcn, maxleiter, evilrabbit];
// A group counts the avatars that `max` leaves out.
const membersAndMore = [...members, { text: "AL" }, { text: "GH" }, { text: "KJ" }];

const onlineChip = {
  position: "bottom-right" as const,
  ui: { base: "bg-green-600 dark:bg-green-800" },
};

const accountItems: DropdownMenuItem[] = [
  { label: "Profile" },
  { label: "Billing" },
  { label: "Settings" },
  { type: "separator" },
  { label: "Log out", color: "error" },
];

// Nuxt UI's names for the pixel sizes of shadcn/ui's sm, default and lg.
const sizes = ["xs", "md", "xl"] as const;
</script>

<template>
  <ParityPage slug="avatar">
    <ParityExample name="Demo" docs="avatar-demo">
      <div class="flex flex-row flex-wrap items-center gap-6 md:gap-12">
        <UAvatar v-bind="shadcn" :ui="{ image: 'grayscale' }" />
        <UAvatar v-bind="evilrabbit" :chip="onlineChip" />
        <UAvatarGroup :max="3" class="grayscale">
          <UAvatar v-for="member in membersAndMore" :key="member.text" v-bind="member" />
        </UAvatarGroup>
      </div>
    </ParityExample>
    <ParityExample name="Basic" docs="avatar-basic">
      <UAvatar v-bind="shadcn" :ui="{ image: 'grayscale' }" />
    </ParityExample>
    <ParityExample name="Badge" docs="avatar-badge">
      <UAvatar v-bind="shadcn" :chip="onlineChip" />
    </ParityExample>
    <ParityExample name="Badge with Icon" docs="avatar-badge-icon">
      <UChip position="bottom-right" inset class="grayscale">
        <UAvatar src="https://github.com/pranathip.png" alt="@pranathip" text="PP" />
        <template #content>
          <UIcon name="i-lucide-plus" />
        </template>
      </UChip>
    </ParityExample>
    <ParityExample name="Avatar Group" docs="avatar-group">
      <UAvatarGroup class="grayscale">
        <UAvatar v-for="member in members" :key="member.text" v-bind="member" />
      </UAvatarGroup>
    </ParityExample>
    <ParityExample name="Avatar Group Count" docs="avatar-group-count">
      <UAvatarGroup :max="3" class="grayscale">
        <UAvatar v-for="member in membersAndMore" :key="member.text" v-bind="member" />
      </UAvatarGroup>
    </ParityExample>
    <ParityExample name="Avatar Group with Icon" docs="avatar-group-count-icon">
      <UAvatarGroup class="grayscale">
        <UAvatar v-for="member in members" :key="member.text" v-bind="member" />
        <UAvatar icon="i-lucide-plus" />
      </UAvatarGroup>
    </ParityExample>
    <ParityExample name="Sizes" docs="avatar-size">
      <div class="flex flex-wrap items-center gap-2 grayscale">
        <UAvatar v-for="size in sizes" :key="size" :size="size" v-bind="shadcn" />
      </div>
    </ParityExample>
    <ParityExample name="Dropdown" docs="avatar-dropdown">
      <UDropdownMenu :items="accountItems" :ui="{ content: 'w-32' }">
        <UButton color="neutral" variant="ghost" square class="rounded-full">
          <UAvatar v-bind="shadcn" alt="shadcn" />
        </UButton>
      </UDropdownMenu>
    </ParityExample>
    <ParityExample name="Fallback">
      <div class="flex flex-wrap items-center gap-2">
        <UAvatar v-for="size in sizes" :key="size" :size="size" alt="Ada Lovelace" />
      </div>
    </ParityExample>
    <ParityExample name="Badge Sizes">
      <div class="flex flex-wrap items-center gap-2">
        <UAvatar
          v-for="size in sizes"
          :key="size"
          :size="size"
          alt="Ada Lovelace"
          :chip="{ position: 'bottom-right' }"
        />
        <UChip v-for="size in sizes" :key="size" position="bottom-right" inset>
          <UAvatar :size="size" alt="Ada Lovelace" />
          <template #content>
            <UIcon name="i-lucide-plus" />
          </template>
        </UChip>
      </div>
    </ParityExample>
    <ParityExample name="Group with Badge">
      <UAvatarGroup>
        <UAvatar alt="Ada Lovelace" :chip="{ position: 'bottom-right' }" />
        <UAvatar alt="Grace Hopper" />
        <UAvatar alt="Katherine Johnson" />
      </UAvatarGroup>
    </ParityExample>
    <ParityExample name="Group Count Sizes">
      <div class="flex flex-col items-start gap-4">
        <UAvatarGroup v-for="size in sizes" :key="size" :size="size" :max="2">
          <UAvatar alt="Ada Lovelace" />
          <UAvatar alt="Grace Hopper" />
          <UAvatar alt="Katherine Johnson" />
          <UAvatar alt="Mary Jackson" />
        </UAvatarGroup>
      </div>
    </ParityExample>
    <ParityExample name="Group Count with Icon Sizes">
      <div class="flex flex-col items-start gap-4">
        <UAvatarGroup v-for="size in sizes" :key="size" :size="size">
          <UAvatar alt="Ada Lovelace" />
          <UAvatar alt="Grace Hopper" />
          <UAvatar icon="i-lucide-plus" />
        </UAvatarGroup>
      </div>
    </ParityExample>
  </ParityPage>
</template>
