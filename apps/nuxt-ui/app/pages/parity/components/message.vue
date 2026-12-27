<script setup lang="ts">
import Reactions from "~/parity/examples/bubble/Reactions.vue";
import { message } from "~/parity/examples/message";

const avatar = (file: string, alt: string) => ({
  src: `https://ui.shadcn.com/avatars/${file}.png`,
  alt,
});
const me = avatar("10", "@me");
const rabbit = avatar("02", "@rabbit");

const solid = { color: "primary", variant: "solid", side: "right" } as const;

const question = message(
  "Here's the image. Can you add it to the PDF? Use it for the cover page.",
  "user",
);
const imageMessage = {
  ...question,
  parts: [
    {
      type: "file" as const,
      mediaType: "image/jpeg",
      url: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&auto=format&fit=crop&q=80",
    },
    ...question.parts,
  ],
};

const feedback = [
  { icon: "i-lucide-copy", label: "Copy", size: "md" as const },
  { icon: "i-lucide-thumbs-up", label: "Like", size: "md" as const },
  { icon: "i-lucide-thumbs-down", label: "Dislike", size: "md" as const },
];
</script>

<template>
  <ParityPage slug="message">
    <ParityExample name="Demo" docs="message-demo">
      <div class="flex w-full max-w-sm flex-col gap-6 py-12">
        <UChatMessage
          v-bind="{ ...message('Deploying to prod real quick.', 'user'), ...solid }"
          :avatar="me"
        />
        <UChatMessage
          v-bind="message('It\'s 4:55 PM. On a Friday.')"
          variant="soft"
          :avatar="rabbit"
        />
        <UChatMessage
          v-bind="{ ...message('It\'s a one-line change.', 'user'), ...solid }"
          :avatar="me"
        >
          <template #actions>Delivered</template>
        </UChatMessage>
        <!-- A Nuxt UI message has one box, so a group is one message per box. -->
        <div class="flex min-w-0 flex-col gap-2">
          <UChatMessage v-bind="message('It\'s always a one-line change 😭.')" variant="soft">
            <!-- Keeps the place of the avatar. -->
            <template #leading />
          </UChatMessage>
          <UChatMessage v-bind="message('look')" variant="soft" :avatar="rabbit">
            <template #content>
              Alright, let me take a look.
              <Reactions aria-label="Reactions: thumbs up"><span>👍</span></Reactions>
            </template>
          </UChatMessage>
        </div>
        <div role="status" class="flex min-h-4 items-center text-sm">
          <UChatShimmer text="Oliver is typing..." />
        </div>
      </div>
    </ParityExample>
    <ParityExample name="Avatar" docs="message-avatar">
      <div class="flex w-full max-w-sm flex-col gap-6 py-12">
        <UChatMessage
          v-bind="message('The build failed during dependency installation.')"
          variant="soft"
          :avatar="avatar('03', '@avatar')"
        />
        <UChatMessage
          v-bind="{ ...message('Can you share the exact error?', 'user'), ...solid }"
          :avatar="avatar('10', '@avatar')"
        />
        <div class="flex min-w-0 flex-col gap-2">
          <UChatMessage v-bind="message('Here\'s the error from the logs')" variant="soft">
            <template #leading />
          </UChatMessage>
          <UChatMessage
            v-bind="
              message(
                'Something went wrong with the build. The libraries are not installed correctly. Try running the build again.',
              )
            "
            variant="soft"
            :avatar="avatar('03', '@avatar')"
          />
        </div>
      </div>
    </ParityExample>
    <ParityExample name="Group" docs="message-group">
      <div class="flex w-full max-w-sm flex-col gap-6 py-12">
        <div class="flex min-w-0 flex-col gap-2">
          <UChatMessage v-bind="message('I checked the registry addresses.')" variant="soft">
            <template #leading />
          </UChatMessage>
          <UChatMessage
            v-bind="message('The component and example JSON now live under the UI registry.')"
            variant="soft"
            :avatar="avatar('02', '@avatar')"
          />
        </div>
      </div>
    </ParityExample>
    <ParityExample name="Header and Footer" docs="message-header-footer">
      <div class="flex w-full max-w-sm flex-col gap-8 py-12">
        <UChatMessage v-bind="message('I already checked the logs.')" variant="soft">
          <template #header>Olivia</template>
        </UChatMessage>
        <UChatMessage
          v-bind="{
            ...message('Send the report to the team. Ping @shadcn if you need help.', 'user'),
            ...solid,
          }"
        >
          <template #actions>
            <div>Read <span class="font-normal">Yesterday</span></div>
          </template>
        </UChatMessage>
      </div>
    </ParityExample>
    <ParityExample name="Actions" docs="message-actions">
      <div class="flex w-full max-w-sm flex-col gap-8 py-12">
        <UChatMessage
          v-bind="message('The install failure is coming from the workspace package.')"
          variant="soft"
          :actions="feedback"
        />
        <UChatMessage
          v-bind="{ ...message('Okay drop me a link. Taking a look...', 'user'), ...solid }"
          :ui="{ actions: 'gap-2' }"
        >
          <template #actions>
            <span class="font-normal text-error">Failed to send</span>
            <UButton
              color="neutral"
              variant="ghost"
              size="xs"
              icon="i-lucide-refresh-ccw"
              aria-label="Retry"
              title="Retry"
            />
          </template>
        </UChatMessage>
      </div>
    </ParityExample>
    <ParityExample name="Attachment" docs="message-attachment">
      <div class="flex w-full max-w-sm flex-col gap-8 py-12">
        <UChatMessage v-bind="{ ...solid, ...imageMessage }">
          <template #files="{ parts }">
            <UChatAttachment
              v-for="part in parts"
              :key="part.url"
              :url="part.url"
              :type="part.mediaType"
              orientation="vertical"
              role="img"
              aria-label="Workspace"
            />
          </template>
        </UChatMessage>
        <div class="flex min-w-0 flex-col gap-2.5">
          <UChatMessage
            v-bind="message('Done. Here\'s the PDF with the image added as the cover page.')"
            variant="soft"
          />
          <UChatAttachment
            as="a"
            href="#file"
            icon="i-lucide-file-text"
            name="sales-dashboard.pdf"
            description="PDF · 2.4 MB"
          />
        </div>
        <UChatMessage v-bind="{ ...message('Thanks. Looks good.', 'user'), ...solid }" />
      </div>
    </ParityExample>
    <ParityExample name="Header and Footer with Avatar">
      <div class="flex w-full max-w-sm flex-col gap-8">
        <UChatMessage
          v-bind="message('I already checked the logs.')"
          variant="soft"
          :avatar="{ text: 'O' }"
        >
          <template #header>Olivia</template>
        </UChatMessage>
        <UChatMessage
          v-bind="{ ...message('Send the report to the team.', 'user'), ...solid }"
          :avatar="{ text: 'ME' }"
        >
          <template #header>You</template>
          <template #actions>Delivered</template>
        </UChatMessage>
      </div>
    </ParityExample>
    <ParityExample name="Unframed">
      <div class="w-full max-w-sm">
        <UChatMessage
          v-bind="
            message(
              'Image optimization is the bottleneck. Key its cache on the lockfile and the image directory instead of the commit hash.',
            )
          "
          :actions="feedback.slice(0, 1)"
        >
          <template #header>Assistant</template>
        </UChatMessage>
      </div>
    </ParityExample>
  </ParityPage>
</template>
