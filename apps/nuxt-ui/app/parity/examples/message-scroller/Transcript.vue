<script setup lang="ts">
import type { ChatMessage } from "./conversations";
import { animateMessage, type MessageAnimation } from "./message-animations";

const {
  messages,
  opening = "end",
  animation,
  ui = {},
} = defineProps<{
  messages: readonly ChatMessage[];
  status?: "ready" | "submitted";
  opening?: "start" | "end";
  /** How a new user message enters. */
  animation?: MessageAnimation;
  ui?: { list?: string; area?: string };
  scrollPadding?: number;
}>();

const area = useTemplateRef("area");
const list = useTemplateRef("list");

const uiMessages = computed(() =>
  messages.map(({ id, role, text }) => ({ id, role, parts: [{ type: "text" as const, text }] })),
);
const content = { ui: { content: "space-y-2" } };

watch(
  () => messages.at(-1),
  async (last) => {
    if (!animation || last?.role !== "user") return;
    await nextTick();
    const row = [...(area.value?.querySelectorAll('[data-role="user"]') ?? [])].at(-1);
    if (row) animateMessage(row, animation);
  },
);

defineExpose({
  area,
  scrollToMessage: (id: string, smooth?: boolean) => list.value?.scrollToMessage(id, smooth),
  scrollToBottom: (smooth?: boolean) => list.value?.scrollToBottom(smooth),
});
</script>

<template>
  <div class="relative flex size-full flex-col overflow-hidden">
    <div
      ref="area"
      class="min-h-0 flex-1 overflow-y-auto overscroll-contain p-(--card-spacing)"
      :class="ui.area"
      :style="scrollPadding === undefined ? undefined : { scrollPaddingTop: `${scrollPadding}px` }"
    >
      <UChatMessages
        ref="list"
        :messages="uiMessages"
        :status="status"
        :should-scroll-to-bottom="opening === 'end'"
        :user="content"
        :assistant="content"
        :class="ui.list"
      >
        <template #content="{ parts }">
          <template v-for="part in parts">
            <template v-if="part.type === 'text'">
              <p
                v-for="paragraph in part.text.split('\n\n')"
                :key="paragraph"
                class="whitespace-pre-wrap"
              >
                {{ paragraph }}
              </p>
            </template>
          </template>
        </template>
      </UChatMessages>
      <slot />
    </div>
  </div>
</template>
