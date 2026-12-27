<script setup lang="ts">
import BubbleCollapsible from "~/parity/examples/bubble/BubbleCollapsible.vue";
import Reactions from "~/parity/examples/bubble/Reactions.vue";
import { message } from "~/parity/examples/message";

const toast = useToast();

const suggestions = [
  { text: "I forgot my password", toast: "You clicked forgot password" },
  { text: "I need help with my subscription", toast: "You clicked help with subscription" },
  {
    text: "Something else. Talk to a human.",
    toast: "You clicked something else. Talk to a human.",
  },
];

const solid = { color: "primary", variant: "solid", side: "right" } as const;
</script>

<template>
  <ParityPage slug="bubble">
    <ParityExample name="Demo" docs="bubble-demo">
      <div class="flex w-full max-w-sm flex-col gap-8 py-12">
        <UChatMessage v-bind="{ ...message('Hey there! what\'s up?', 'user'), ...solid }" />
        <div class="flex min-w-0 flex-col gap-2">
          <UChatMessage v-bind="message('Hey! Want to see chat bubbles?')" variant="soft" />
          <UChatMessage v-bind="message('groups')" variant="soft">
            <template #content>
              I can group messages, switch sides, and keep the whole thread easy to scan.
              <Reactions role="img" aria-label="Reaction: thumbs up"><span>👍</span></Reactions>
            </template>
          </UChatMessage>
        </div>
        <UChatMessage
          v-bind="{ ...message('Sure. Hit me with your best demo.', 'user'), ...solid }"
        />
        <UChatMessage v-bind="message('meta')" variant="soft">
          <template #content>
            Yes. You are reading a demo that is demoing itself. Very meta. Very on-brand.
            <Reactions role="img" aria-label="Reactions: thumbs up, fire, eyes, and 2 more">
              <span>👍</span>
              <span>🔥</span>
              <span>👀</span>
              <span>+2</span>
            </Reactions>
          </template>
        </UChatMessage>
      </div>
    </ParityExample>
    <ParityExample name="Variants" docs="bubble-variants">
      <div class="flex w-full max-w-sm flex-col gap-12 py-12">
        <UChatMessage
          v-bind="message('This is the default primary bubble.')"
          color="primary"
          variant="solid"
        />
        <!-- Nuxt UI has one grey without a frame, which stands in for both of shadcn/ui's. -->
        <UChatMessage
          v-bind="message('This is the secondary variant.')"
          variant="soft"
          side="right"
        />
        <UChatMessage v-bind="message('muted')" variant="soft">
          <template #content>
            This one is muted. It uses a lower emphasis color for the chat bubble.
            <Reactions role="img" aria-label="Reaction: thumbs up"><span>👍</span></Reactions>
          </template>
        </UChatMessage>
        <UChatMessage
          v-bind="
            message(
              'This one is tinted. The tint is a softer color derived from the primary color.',
            )
          "
          color="primary"
          variant="soft"
          side="right"
        />
        <UChatMessage v-bind="message('We can also use an outlined variant.')" variant="outline" />
        <UChatMessage v-bind="message('destructive')" color="error" variant="soft" side="right">
          <template #content>
            Or a destructive variant with a reaction.
            <Reactions role="img" aria-label="Reaction: fire"><span>🔥</span></Reactions>
          </template>
        </UChatMessage>
        <UChatMessage v-bind="message('ghost')">
          <template #content>
            <p>
              Ghost bubbles work for assistant text, <span class="font-semibold">markdown</span>,
              and other content that should not be framed.
            </p>
            <p>
              This is perfect for assistant messages that should not have a frame and can take the
              full width of the container. You can also render
              <code class="rounded-sm bg-muted px-1 py-0.5 font-mono text-[0.9em]">code</code> in
              it.
            </p>
            <p>Ghost bubbles are full width and can take the full width of the container.</p>
          </template>
        </UChatMessage>
      </div>
    </ParityExample>
    <ParityExample name="Alignment" docs="bubble-alignment">
      <div class="flex w-full max-w-sm flex-col gap-8 py-12">
        <UChatMessage
          v-bind="message('This bubble is aligned to the start. This is the default alignment.')"
          variant="soft"
        />
        <UChatMessage
          v-bind="{
            ...message('This bubble is aligned to the end. Use this for user messages.', 'user'),
            ...solid,
          }"
        />
      </div>
    </ParityExample>
    <ParityExample name="Group Demo" docs="bubble-group-demo">
      <div class="flex w-full max-w-sm flex-col gap-8 py-12">
        <UChatMessage v-bind="message('Can you tell me what\'s the issue?')" variant="soft" />
        <div class="flex min-w-0 flex-col gap-2">
          <UChatMessage v-bind="{ ...message('You tell me!', 'user'), ...solid }" />
          <UChatMessage
            v-bind="{ ...message('It worked yesterday. You broke it!', 'user'), ...solid }"
          />
          <UChatMessage v-bind="{ ...message('bug', 'user'), ...solid }">
            <template #content>
              Find the bug and fix it.
              <Reactions align="start" aria-label="Reactions: eyes"><span>👀</span></Reactions>
            </template>
          </UChatMessage>
        </div>
        <UChatMessage
          v-bind="
            message(
              'Want me to diff yesterday\'s you against today\'s you? It\'s a bit embarrassing.',
            )
          "
          variant="soft"
        />
      </div>
    </ParityExample>
    <ParityExample name="Links and Buttons" docs="bubble-link-button">
      <div class="flex w-full max-w-sm flex-col gap-8 py-12">
        <UChatMessage v-bind="message('How can I help you today?')" variant="soft" />
        <div class="flex min-w-0 flex-col gap-2">
          <UChatMessage
            v-for="suggestion in suggestions"
            :key="suggestion.text"
            v-bind="message(suggestion.text, 'user')"
            as="button"
            type="button"
            color="primary"
            variant="soft"
            side="right"
            @click="toast.add({ title: suggestion.toast })"
          />
        </div>
      </div>
    </ParityExample>
    <ParityExample name="Reactions" docs="bubble-reactions">
      <div class="flex w-full max-w-sm flex-col gap-12 py-12">
        <UChatMessage v-bind="message('tests', 'user')" variant="soft" side="right">
          <template #content>
            I don't need tests, I know my code works.
            <Reactions align="start" role="img" aria-label="Reactions: thumbs up, surprised">
              <span>👍</span>
              <span>😮</span>
            </Reactions>
          </template>
        </UChatMessage>
        <UChatMessage v-bind="message('bold')" variant="soft">
          <template #content>
            Bold. Fine I'll add some tests. I'll let you know when they're done.
            <Reactions role="img" aria-label="Reactions: eyes, rocket, and 2 more">
              <span>👀</span>
              <span>🚀</span>
              <span>+2</span>
            </Reactions>
          </template>
        </UChatMessage>
        <UChatMessage v-bind="{ ...message('passed', 'user'), ...solid }">
          <template #content>
            Tests passed on the first try. All 142 of them. Looking good!
            <Reactions
              side="top"
              align="start"
              role="img"
              aria-label="Reactions: party popper, clapping hands"
            >
              <span>🎉</span>
              <span>👏</span>
            </Reactions>
          </template>
        </UChatMessage>
        <UChatMessage v-bind="message('command')" color="error" variant="soft">
          <template #content>
            Are you sure I can run this command?
            <Reactions>
              <UButton
                color="neutral"
                variant="ghost"
                size="xs"
                label="Yes, run it"
                @click="
                  toast.add({ title: 'You clicked yes, running command...', color: 'success' })
                "
              />
            </Reactions>
          </template>
        </UChatMessage>
      </div>
    </ParityExample>
    <ParityExample name="Show More / Collapsible" docs="bubble-collapsible">
      <BubbleCollapsible />
    </ParityExample>
    <ParityExample name="Tooltip" docs="bubble-tooltip">
      <div class="flex w-full max-w-sm flex-col gap-4 py-12">
        <UChatMessage v-bind="message('Did you remove the stale route?')" variant="soft" />
        <UChatMessage v-bind="{ ...message('removed', 'user'), ...solid }">
          <template #content>
            Yes, removed it from the registry.
            <Reactions>
              <UTooltip text="Read on Jan 5, 2026 at 4:32 PM">
                <UButton
                  color="neutral"
                  variant="ghost"
                  size="xs"
                  icon="i-lucide-check"
                  aria-label="Read"
                />
              </UTooltip>
            </Reactions>
          </template>
        </UChatMessage>
      </div>
    </ParityExample>
    <ParityExample name="Popover" docs="bubble-popover">
      <div class="flex w-full max-w-sm flex-col gap-4 py-12">
        <UChatMessage v-bind="{ ...message('Run the build script.', 'user'), ...solid }" />
        <UChatMessage v-bind="message('failed')" color="error" variant="soft">
          <template #content>
            Failed to run the command.
            <Reactions>
              <UPopover>
                <UButton
                  color="neutral"
                  variant="ghost"
                  size="xs"
                  icon="i-lucide-info"
                  aria-label="Show error details"
                  class="aria-expanded:text-error"
                />
                <template #content>
                  <div class="flex flex-col gap-1 text-sm">
                    <h2 class="font-medium">Command failed with exit code 1</h2>
                    <p class="text-muted">ENOENT: no such file or directory, open pnpm-lock.yaml</p>
                  </div>
                </template>
              </UPopover>
            </Reactions>
          </template>
        </UChatMessage>
      </div>
    </ParityExample>
    <ParityExample name="Long Text">
      <div class="flex w-full max-w-sm flex-col gap-8">
        <UChatMessage
          v-bind="{
            ...message(
              'https://example.com/a-link-that-is-far-too-long-to-fit-on-a-single-line-of-a-bubble',
              'user',
            ),
            ...solid,
          }"
        />
      </div>
    </ParityExample>
  </ParityPage>
</template>
