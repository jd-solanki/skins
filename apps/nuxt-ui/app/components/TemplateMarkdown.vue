<script setup lang="ts">
import { Markdown } from "@comark/vue";
import emoji from "@comark/vue/plugins/emoji";
import shiki from "@comark/vue/plugins/shiki";

/** Stands in for what the templates render Markdown with: Nuxt Content, MDC or their own component. */
defineProps<{
  /** The text, or the page it belongs to. */
  value: string | { body: string };
}>();

const plugins = [shiki(), emoji()];
</script>

<template>
  <Markdown :value="typeof value === 'string' ? value : value.body" :plugins="plugins" />
</template>
