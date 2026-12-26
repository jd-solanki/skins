import { CheckIcon, InfoIcon } from "lucide-react";
import { toast } from "sonner";

import { ComponentPage, Example } from "@/components/example";
import { Bubble, BubbleContent, BubbleGroup, BubbleReactions } from "@/components/ui/bubble";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Toaster } from "@/components/ui/sonner";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { BubbleCollapsible } from "@/examples/bubble/bubble-collapsible";

export default function BubblePage() {
  return (
    <ComponentPage slug="bubble">
      <Example name="Demo" docs="bubble-demo">
        {" "}
        <div className="flex w-full max-w-sm flex-col gap-8 py-12">
          <Bubble align="end">
            <BubbleContent>Hey there! what&apos;s up?</BubbleContent>
          </Bubble>
          <BubbleGroup>
            <Bubble variant="muted">
              <BubbleContent>Hey! Want to see chat bubbles?</BubbleContent>
            </Bubble>
            <Bubble variant="muted">
              <BubbleContent>
                I can group messages, switch sides, and keep the whole thread easy to scan.
              </BubbleContent>
              <BubbleReactions role="img" aria-label="Reaction: thumbs up">
                <span>👍</span>
              </BubbleReactions>
            </Bubble>
          </BubbleGroup>
          <Bubble align="end">
            <BubbleContent>Sure. Hit me with your best demo.</BubbleContent>
          </Bubble>
          <Bubble variant="muted">
            <BubbleContent>
              Yes. You are reading a demo that is demoing itself. Very meta. Very on-brand.
            </BubbleContent>
            <BubbleReactions role="img" aria-label="Reactions: thumbs up, fire, eyes, and 2 more">
              <span>👍</span>
              <span>🔥</span>
              <span>👀</span>
              <span>+2</span>
            </BubbleReactions>
          </Bubble>
        </div>
      </Example>
      <Example name="Variants" docs="bubble-variants">
        {" "}
        <div className="flex w-full max-w-sm flex-col gap-12 py-12">
          <Bubble>
            <BubbleContent>This is the default primary bubble.</BubbleContent>
          </Bubble>
          <Bubble variant="secondary" align="end">
            <BubbleContent>This is the secondary variant.</BubbleContent>
          </Bubble>
          <Bubble variant="muted">
            <BubbleContent>
              This one is muted. It uses a lower emphasis color for the chat bubble.
            </BubbleContent>
            <BubbleReactions role="img" aria-label="Reaction: thumbs up">
              <span>👍</span>
            </BubbleReactions>
          </Bubble>
          <Bubble variant="tinted" align="end">
            <BubbleContent>
              This one is tinted. The tint is a softer color derived from the primary color.
            </BubbleContent>
          </Bubble>
          <Bubble variant="outline">
            <BubbleContent>We can also use an outlined variant.</BubbleContent>
          </Bubble>
          <Bubble variant="destructive" align="end">
            <BubbleContent>Or a destructive variant with a reaction.</BubbleContent>
            <BubbleReactions role="img" aria-label="Reaction: fire">
              <span>🔥</span>
            </BubbleReactions>
          </Bubble>
          <Bubble variant="ghost">
            <BubbleContent>
              <div className="w-full min-w-0 space-y-4 overflow-hidden">
                <p>
                  Ghost bubbles work for assistant text,{" "}
                  <span className="font-semibold">markdown</span>, and other content that should not
                  be framed.
                </p>
                <p>
                  This is perfect for assistant messages that should not have a frame and can take
                  the full width of the container. You can also render{" "}
                  <code className="rounded-sm bg-muted px-1 py-0.5 font-mono text-[0.9em]">
                    code
                  </code>{" "}
                  in it.
                </p>
                <p>Ghost bubbles are full width and can take the full width of the container.</p>
              </div>
            </BubbleContent>
          </Bubble>
        </div>
      </Example>
      <Example name="Alignment" docs="bubble-alignment">
        {" "}
        <div className="flex w-full max-w-sm flex-col gap-8 py-12">
          <Bubble variant="muted">
            <BubbleContent>
              This bubble is aligned to the start. This is the default alignment.
            </BubbleContent>
          </Bubble>
          <Bubble align="end">
            <BubbleContent>
              This bubble is aligned to the end. Use this for user messages.
            </BubbleContent>
          </Bubble>
        </div>
      </Example>
      <Example name="Group Demo" docs="bubble-group-demo">
        {" "}
        <div className="flex w-full max-w-sm flex-col gap-8 py-12">
          <Bubble variant="muted">
            <BubbleContent>Can you tell me what&apos;s the issue?</BubbleContent>
          </Bubble>
          <BubbleGroup>
            <Bubble align="end">
              <BubbleContent>You tell me!</BubbleContent>
            </Bubble>
            <Bubble align="end">
              <BubbleContent>It worked yesterday. You broke it!</BubbleContent>
            </Bubble>
            <Bubble align="end">
              <BubbleContent>Find the bug and fix it.</BubbleContent>
              <BubbleReactions aria-label="Reactions: eyes" align="start">
                <span>👀</span>
              </BubbleReactions>
            </Bubble>
          </BubbleGroup>
          <Bubble variant="muted">
            <BubbleContent>
              Want me to diff yesterday&apos;s you against today&apos;s you? It&apos;s a bit
              embarrassing.
            </BubbleContent>
          </Bubble>
        </div>
      </Example>
      <Example name="Links and Buttons" docs="bubble-link-button">
        {" "}
        <div className="flex w-full max-w-sm flex-col gap-8 py-12">
          <Bubble variant="muted">
            <BubbleContent>How can I help you today?</BubbleContent>
          </Bubble>
          <BubbleGroup>
            <Bubble variant="tinted" align="end">
              <BubbleContent
                render={<button onClick={() => toast("You clicked forgot password")} />}
              >
                I forgot my password
              </BubbleContent>
            </Bubble>
            <Bubble variant="tinted" align="end">
              <BubbleContent
                render={<button onClick={() => toast("You clicked help with subscription")} />}
              >
                I need help with my subscription
              </BubbleContent>
            </Bubble>
            <Bubble variant="tinted" align="end">
              <BubbleContent
                render={
                  <button onClick={() => toast("You clicked something else. Talk to a human.")} />
                }
              >
                Something else. Talk to a human.
              </BubbleContent>
            </Bubble>
          </BubbleGroup>
        </div>
        <Toaster />
      </Example>
      <Example name="Reactions" docs="bubble-reactions">
        {" "}
        <div className="flex w-full max-w-sm flex-col gap-12 py-12">
          <Bubble variant="muted" align="end">
            <BubbleContent>I don&apos;t need tests, I know my code works.</BubbleContent>
            <BubbleReactions align="start" role="img" aria-label="Reactions: thumbs up, surprised">
              <span>👍</span>
              <span>😮</span>
            </BubbleReactions>
          </Bubble>
          <Bubble variant="muted">
            <BubbleContent>
              Bold. Fine I&apos;ll add some tests. I&apos;ll let you know when they&apos;re done.
            </BubbleContent>
            <BubbleReactions role="img" aria-label="Reactions: eyes, rocket, and 2 more">
              <span>👀</span>
              <span>🚀</span>
              <span>+2</span>
            </BubbleReactions>
          </Bubble>
          <Bubble variant="default" align="end">
            <BubbleContent>
              Tests passed on the first try. All 142 of them. Looking good!
            </BubbleContent>
            <BubbleReactions
              side="top"
              align="start"
              role="img"
              aria-label="Reactions: party popper, clapping hands"
            >
              <span>🎉</span>
              <span>👏</span>
            </BubbleReactions>
          </Bubble>
          <Bubble variant="destructive">
            <BubbleContent>Are you sure I can run this command?</BubbleContent>
            <BubbleReactions>
              <Button
                variant="ghost"
                size="xs"
                onClick={() => toast.success("You clicked yes, running command...")}
              >
                Yes, run it
              </Button>
            </BubbleReactions>
          </Bubble>
        </div>
        <Toaster />
      </Example>
      <Example name="Show More / Collapsible" docs="bubble-collapsible">
        <BubbleCollapsible />
      </Example>
      <Example name="Tooltip" docs="bubble-tooltip">
        {" "}
        <div className="flex w-full max-w-sm flex-col gap-4 py-12">
          <Bubble variant="secondary">
            <BubbleContent>Did you remove the stale route?</BubbleContent>
          </Bubble>
          <Bubble align="end">
            <BubbleContent>Yes, removed it from the registry.</BubbleContent>
            <BubbleReactions>
              <Tooltip>
                <TooltipTrigger render={<Button variant="ghost" size="icon-xs" />}>
                  <CheckIcon />
                </TooltipTrigger>
                <TooltipContent>Read on Jan 5, 2026 at 4:32 PM</TooltipContent>
              </Tooltip>
            </BubbleReactions>
          </Bubble>
        </div>
      </Example>
      <Example name="Popover" docs="bubble-popover">
        {" "}
        <div className="flex w-full max-w-sm flex-col gap-4 py-12">
          <Bubble align="end">
            <BubbleContent>Run the build script.</BubbleContent>
          </Bubble>
          <Bubble variant="destructive">
            <BubbleContent>Failed to run the command.</BubbleContent>
            <BubbleReactions>
              <Popover>
                <PopoverTrigger
                  render={
                    <Button
                      variant="ghost"
                      size="icon-xs"
                      aria-label="Show error details"
                      className="aria-expanded:text-destructive"
                    />
                  }
                >
                  <InfoIcon />
                </PopoverTrigger>
                <PopoverContent>
                  <PopoverHeader>
                    <PopoverTitle className="text-sm">Command failed with exit code 1</PopoverTitle>
                    <PopoverDescription className="text-sm">
                      ENOENT: no such file or directory, open pnpm-lock.yaml
                    </PopoverDescription>
                  </PopoverHeader>
                </PopoverContent>
              </Popover>
            </BubbleReactions>
          </Bubble>
        </div>
      </Example>
      <Example name="Long Text">
        <div className="flex w-full max-w-sm flex-col gap-8">
          <Bubble align="end">
            <BubbleContent>
              https://example.com/a-link-that-is-far-too-long-to-fit-on-a-single-line-of-a-bubble
            </BubbleContent>
          </Bubble>
        </div>
      </Example>
    </ComponentPage>
  );
}
