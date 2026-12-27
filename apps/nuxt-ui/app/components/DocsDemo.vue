<script setup lang="ts">
import * as themes from "#build/ui";
import { get, set } from "#ui/utils";

interface Control {
  /** The prop, or the path to a value inside it. */
  key: string;
  label: string;
  items?: unknown[];
}

const {
  props: initialProps = {},
  theme,
  controls = [],
  model = [],
} = defineProps<{
  props?: Record<string, unknown>;
  /** The component's key in Nuxt UI's theme. It lists what a control offers. */
  theme?: string;
  controls?: Control[];
  /** Props the component changes itself. `modelValue` always is one. */
  model?: string[];
  frameClass?: string;
  overflowHidden?: boolean;
}>();

// The demos carry other props than any type can say before the page is written.
// oxlint-disable-next-line typescript/no-explicit-any
defineSlots<{ default: (scope: { props: any }) => unknown }>();

const values = reactive({ ...initialProps });
const listeners = Object.fromEntries(
  [...model, ...("modelValue" in initialProps ? ["modelValue"] : [])].map((key) => [
    `onUpdate:${key}`,
    (value: unknown) => set(values, key, value),
  ]),
);

const variants = computed(
  () =>
    (themes as Record<string, { variants?: Record<string, object> }>)[theme ?? ""]?.variants ?? {},
);

function listChoices({ key, items }: Control): unknown[] {
  if (items) return items;
  if (typeof get(initialProps, key) === "boolean") return [true, false];
  return Object.keys(variants.value[key] ?? {}).filter((name) => !["true", "false"].includes(name));
}

const fields = controls.map((control) => ({
  ...control,
  items: listChoices(control).map((value) => ({ label: String(value), value: value as string })),
  type: typeof get(initialProps, control.key) === "number" ? "number" : "text",
}));
</script>

<template>
  <div class="rounded-md border border-muted">
    <div
      v-if="fields.length > 0"
      class="flex flex-wrap items-center gap-2.5 border-b border-muted px-4 py-2.5"
    >
      <UFieldGroup v-for="{ key, label, items, type } in fields" :key="key" size="sm">
        <UBadge color="neutral" variant="outline" :label="label" class="text-muted" />
        <USelect
          v-if="items.length > 0"
          :model-value="get(values, key)"
          :items="items"
          :aria-label="label"
          color="neutral"
          class="min-w-20"
          @update:model-value="set(values, key, $event)"
        />
        <UInput
          v-else
          :model-value="get(values, key)"
          :type="type"
          :aria-label="label"
          color="neutral"
          @update:model-value="set(values, key, $event)"
        />
      </UFieldGroup>
    </div>
    <div
      data-demo
      class="relative flex justify-center p-4"
      :class="[frameClass, { 'overflow-hidden': overflowHidden }]"
    >
      <slot :props="{ ...values, ...listeners }" />
    </div>
  </div>
</template>
