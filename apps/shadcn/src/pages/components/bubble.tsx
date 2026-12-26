import { HeartIcon } from "lucide-react";

import { ComponentPage, Example } from "@/components/example";
import { Bubble, BubbleContent, BubbleGroup, BubbleReactions } from "@/components/ui/bubble";

const variants = [
  { name: "Default", variant: "default", text: "This is the default primary bubble." },
  { name: "Secondary", variant: "secondary", text: "This is the secondary variant." },
  { name: "Muted", variant: "muted", text: "This one is muted. It has a lower emphasis color." },
  { name: "Tinted", variant: "tinted", text: "This one is a softer color of the primary color." },
  { name: "Outline", variant: "outline", text: "We can also use an outlined variant." },
  { name: "Destructive", variant: "destructive", text: "Are you sure I can run this command?" },
  { name: "Ghost", variant: "ghost", text: "Ghost bubbles have no frame." },
] as const;

export default function BubblePage() {
  return (
    <ComponentPage slug="bubble">
      {variants.map(({ name, variant, text }) => (
        <Example key={name} name={name}>
          <div className="flex w-full max-w-sm flex-col gap-8">
            <Bubble variant={variant}>
              <BubbleContent>{text}</BubbleContent>
            </Bubble>
            <Bubble variant={variant} align="end">
              <BubbleContent>{text}</BubbleContent>
            </Bubble>
          </div>
        </Example>
      ))}
      <Example name="Long Text">
        <div className="flex w-full max-w-sm flex-col gap-8">
          <Bubble variant="muted">
            <BubbleContent>
              I can switch sides, wrap long messages, and keep the whole thread easy to scan.
            </BubbleContent>
          </Bubble>
          <Bubble align="end">
            <BubbleContent>
              https://example.com/a-link-that-is-far-too-long-to-fit-on-a-single-line-of-a-bubble
            </BubbleContent>
          </Bubble>
          <Bubble variant="ghost">
            <BubbleContent>
              Ghost bubbles work for assistant text and other content that should not be framed, and
              they take the full width of the container.
            </BubbleContent>
          </Bubble>
        </div>
      </Example>
      <Example name="Group">
        <BubbleGroup className="w-full max-w-sm">
          <Bubble variant="muted">
            <BubbleContent>The build failed.</BubbleContent>
          </Bubble>
          <Bubble variant="muted">
            <BubbleContent>Can you share the exact error?</BubbleContent>
          </Bubble>
        </BubbleGroup>
      </Example>
      <Example
        name="Reactions"
        noCounterpart="Nuxt UI's ChatMessage has no reactions, and no slot that sits on the edge of its box."
      >
        <Bubble variant="muted">
          <BubbleContent>Tests passed on the first try.</BubbleContent>
          <BubbleReactions role="img" aria-label="Reaction: heart">
            <HeartIcon className="size-4" />
          </BubbleReactions>
        </Bubble>
      </Example>
      <Example
        name="Button"
        noCounterpart="Nuxt UI's ChatMessage cannot turn its box into a link or a button. Its as prop changes the whole row."
      >
        <Bubble variant="tinted">
          <BubbleContent render={<button type="button" />}>I forgot my password</BubbleContent>
        </Bubble>
      </Example>
    </ComponentPage>
  );
}
