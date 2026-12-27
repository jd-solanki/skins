<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import ToastActionsExample from "~/docs/examples/toast/ToastActionsExample.vue";
import ToastAvatarExample from "~/docs/examples/toast/ToastAvatarExample.vue";
import ToastCallbackExample from "~/docs/examples/toast/ToastCallbackExample.vue";
import ToastCloseExample from "~/docs/examples/toast/ToastCloseExample.vue";
import ToastCloseIconExample from "~/docs/examples/toast/ToastCloseIconExample.vue";
import ToastColorExample from "~/docs/examples/toast/ToastColorExample.vue";
import ToastDescriptionExample from "~/docs/examples/toast/ToastDescriptionExample.vue";
import ToastDuplicateExample from "~/docs/examples/toast/ToastDuplicateExample.vue";
import ToastDurationExample from "~/docs/examples/toast/ToastDurationExample.vue";
import ToastExample from "~/docs/examples/toast/ToastExample.vue";
import ToastHtmlExample from "~/docs/examples/toast/ToastHtmlExample.vue";
import ToastIconExample from "~/docs/examples/toast/ToastIconExample.vue";
import ToastOrientationExample from "~/docs/examples/toast/ToastOrientationExample.vue";
import ToastProgressExample from "~/docs/examples/toast/ToastProgressExample.vue";
import ToastPromiseExample from "~/docs/examples/toast/ToastPromiseExample.vue";
import ToastTitleExample from "~/docs/examples/toast/ToastTitleExample.vue";
const demo1 = { title: "Uh oh! Something went wrong." };
const demo2 = {
  title: "Uh oh! Something went wrong.",
  description: "There was a problem with your request.",
};
const demo3 = { icon: "i-lucide-wifi" };
const demo4 = { avatar: { src: "https://github.com/benjamincanac.png" } };
const demo5 = { color: "neutral" };
const demo6 = { closeIcon: "i-lucide-arrow-right" };
const demo7 = { description: "There was a problem with your request." };
const demo8 = { duration: 0 };
const demo9 = { orientation: "horizontal" };
</script>
<template>
  <DocsPage slug="toast">
    <DocsSection title="Usage">
      <DocsDemo v-slot="{ props }">
        <ToastExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Title">
      <DocsDemo :props="demo1" :controls="[{ key: 'title', label: 'title' }]" v-slot="{ props }">
        <ToastTitleExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Description">
      <DocsDemo
        :props="demo2"
        :controls="[
          { key: 'title', label: 'title' },
          { key: 'description', label: 'description' },
        ]"
        v-slot="{ props }"
      >
        <ToastDescriptionExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Icon">
      <DocsDemo :props="demo3" :controls="[{ key: 'icon', label: 'icon' }]" v-slot="{ props }">
        <ToastIconExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Avatar">
      <DocsDemo
        :props="demo4"
        :controls="[{ key: 'avatar', label: 'avatar.src' }]"
        v-slot="{ props }"
      >
        <ToastAvatarExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Color">
      <DocsDemo
        :props="demo5"
        :controls="[
          {
            key: 'color',
            label: 'color',
            items: ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral'],
          },
        ]"
        v-slot="{ props }"
      >
        <ToastColorExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Close">
      <DocsDemo v-slot="{ props }">
        <ToastCloseExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Close Icon">
      <DocsDemo
        :props="demo6"
        :controls="[{ key: 'closeIcon', label: 'closeIcon' }]"
        v-slot="{ props }"
      >
        <ToastCloseIconExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Actions">
      <DocsDemo
        :props="demo7"
        :controls="[{ key: 'description', label: 'description' }]"
        v-slot="{ props }"
      >
        <ToastActionsExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Duration">
      <DocsDemo
        :props="demo8"
        :controls="[{ key: 'duration', label: 'duration', items: [0, 1000, 3000, 5000] }]"
        v-slot="{ props }"
      >
        <ToastDurationExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Progress">
      <DocsDemo v-slot="{ props }">
        <ToastProgressExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Orientation">
      <DocsDemo
        :props="demo9"
        :controls="[
          { key: 'orientation', label: 'orientation', items: ['horizontal', 'vertical'] },
        ]"
        v-slot="{ props }"
      >
        <ToastOrientationExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Change global position">
      <DocsDemo v-slot="{ props }">
        <ToastExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Change global duration">
      <DocsDemo v-slot="{ props }">
        <ToastExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Change global max">
      <DocsDemo v-slot="{ props }">
        <ToastExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Stacked toasts">
      <DocsDemo v-slot="{ props }">
        <ToastExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Deduplicated toasts">
      <DocsDemo v-slot="{ props }">
        <ToastDuplicateExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With callback">
      <DocsDemo v-slot="{ props }">
        <ToastCallbackExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With promise">
      <DocsDemo v-slot="{ props }">
        <ToastPromiseExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With HTML content">
      <DocsDemo v-slot="{ props }">
        <ToastHtmlExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
