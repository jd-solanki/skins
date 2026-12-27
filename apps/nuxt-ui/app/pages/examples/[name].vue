<script setup lang="ts">
import { camelCase, upperFirst } from "scule";

definePageMeta({ layout: false });

const route = useRoute();

const examples = {
  ...import.meta.glob<{ default: Component }>("~/docs/examples/**/*.vue"),
  ...import.meta.glob<{ default: Component }>("~/own-examples/*.vue"),
};
const fileName = `/${upperFirst(camelCase(String(route.params.name)))}.vue`;
const load = Object.entries(examples).find(([path]) => path.endsWith(fileName))?.[1];
if (!load) throw createError({ status: 404, statusText: "Example not found" });

const example = defineAsyncComponent(load);
</script>

<template>
  <div class="flex h-screen flex-col items-center">
    <component :is="example" v-bind="route.query" />
  </div>
</template>
