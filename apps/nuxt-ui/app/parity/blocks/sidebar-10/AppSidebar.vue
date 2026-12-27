<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui";

import NavFavorites from "./NavFavorites.vue";
import NavWorkspaces from "./NavWorkspaces.vue";
import TeamSwitcher from "./TeamSwitcher.vue";

const open = defineModel<boolean>("open", { default: true });

const teams = [
  { name: "Acme Inc", logo: "i-lucide-terminal", plan: "Enterprise" },
  { name: "Acme Corp.", logo: "i-lucide-audio-lines", plan: "Startup" },
  { name: "Evil Corp.", logo: "i-lucide-terminal", plan: "Free" },
];

/** A link to "#" leads to the open page, which would mark it active. */
const link = { to: "#", active: false };

const navMain: NavigationMenuItem[] = [
  { label: "Search", icon: "i-lucide-search", ...link },
  { label: "Ask AI", icon: "i-lucide-sparkles", ...link },
  { label: "Home", icon: "i-lucide-house", to: "#", active: true },
  { label: "Inbox", icon: "i-lucide-inbox", ...link },
];

const navSecondary: NavigationMenuItem[] = [
  { label: "Calendar", icon: "i-lucide-calendar", ...link },
  { label: "Settings", icon: "i-lucide-settings-2", ...link },
  { label: "Templates", icon: "i-lucide-blocks", ...link },
  { label: "Trash", icon: "i-lucide-trash-2", ...link },
  { label: "Help", icon: "i-lucide-message-circle-question-mark", ...link },
];

const favorites = [
  { name: "Project Management & Task Tracking", emoji: "📊" },
  { name: "Family Recipe Collection & Meal Planning", emoji: "🍳" },
  { name: "Fitness Tracker & Workout Routines", emoji: "💪" },
  { name: "Book Notes & Reading List", emoji: "📚" },
  { name: "Sustainable Gardening Tips & Plant Care", emoji: "🌱" },
  { name: "Language Learning Progress & Resources", emoji: "🗣️" },
  { name: "Home Renovation Ideas & Budget Tracker", emoji: "🏠" },
  { name: "Personal Finance & Investment Portfolio", emoji: "💰" },
  { name: "Movie & TV Show Watchlist with Reviews", emoji: "🎬" },
  { name: "Daily Habit Tracker & Goal Setting", emoji: "✅" },
];

const workspaces = [
  {
    name: "Personal Life Management",
    emoji: "🏠",
    pages: [
      { name: "Daily Journal & Reflection", emoji: "📔" },
      { name: "Health & Wellness Tracker", emoji: "🍏" },
      { name: "Personal Growth & Learning Goals", emoji: "🌟" },
    ],
  },
  {
    name: "Professional Development",
    emoji: "💼",
    pages: [
      { name: "Career Objectives & Milestones", emoji: "🎯" },
      { name: "Skill Acquisition & Training Log", emoji: "🧠" },
      { name: "Networking Contacts & Events", emoji: "🤝" },
    ],
  },
  {
    name: "Creative Projects",
    emoji: "🎨",
    pages: [
      { name: "Writing Ideas & Story Outlines", emoji: "✍️" },
      { name: "Art & Design Portfolio", emoji: "🖼️" },
      { name: "Music Composition & Practice Log", emoji: "🎵" },
    ],
  },
  {
    name: "Home Management",
    emoji: "🏡",
    pages: [
      { name: "Household Budget & Expense Tracking", emoji: "💰" },
      { name: "Home Maintenance Schedule & Tasks", emoji: "🔧" },
      { name: "Family Calendar & Event Planning", emoji: "📅" },
    ],
  },
  {
    name: "Travel & Adventure",
    emoji: "🧳",
    pages: [
      { name: "Trip Planning & Itineraries", emoji: "🗺️" },
      { name: "Travel Bucket List & Inspiration", emoji: "🌎" },
      { name: "Travel Journal & Photo Gallery", emoji: "📸" },
    ],
  },
];
</script>

<!-- shadcn/ui's block asks for no border, but its Sidebar has a stronger class that keeps it. -->
<template>
  <USidebar v-model:open="open" rail>
    <template #header>
      <TeamSwitcher :teams="teams" />
      <UNavigationMenu orientation="vertical" :items="navMain" />
    </template>

    <NavFavorites :favorites="favorites" />
    <NavWorkspaces :workspaces="workspaces" />
    <UNavigationMenu orientation="vertical" :items="navSecondary" class="mt-auto" />
  </USidebar>
</template>
