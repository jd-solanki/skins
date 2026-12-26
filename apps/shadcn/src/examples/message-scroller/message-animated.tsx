import { type ComponentProps, useEffect, useRef } from "react";

import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Message, MessageContent } from "@/components/ui/message";
import { MessageScrollerItem } from "@/components/ui/message-scroller";

import { animateMessage, MESSAGE_ANIMATIONS, type MessageAnimation } from "./message-animations";
import type { ChatMessage } from "./scripted-chat";

type BubbleVariant = ComponentProps<typeof Bubble>["variant"];

interface MessageAnimatedProps {
  message: ChatMessage;
  animationPreset?: MessageAnimation;
  scrollAnchor?: boolean;
  userVariant?: BubbleVariant;
  assistantVariant?: BubbleVariant;
}

/** The docs' own message row. Only a user message animates, when it enters. */
export function MessageAnimated({
  message,
  animationPreset = MESSAGE_ANIMATIONS["slide-up"],
  scrollAnchor,
  userVariant = "muted",
  assistantVariant = "ghost",
}: MessageAnimatedProps) {
  const isUserMessage = message.role === "user";
  const item = useRef<HTMLDivElement>(null);
  const entrance = useRef(animationPreset);
  useEffect(() => {
    if (isUserMessage && item.current) animateMessage(item.current, entrance.current);
  }, [isUserMessage]);

  return (
    <MessageScrollerItem
      ref={item}
      messageId={message.id}
      scrollAnchor={scrollAnchor ?? isUserMessage}
    >
      <Message align={isUserMessage ? "end" : "start"}>
        <MessageContent>
          <Bubble variant={isUserMessage ? userVariant : assistantVariant}>
            <BubbleContent className="space-y-2">
              {message.text.split("\n\n").map((paragraph) => (
                <p key={paragraph} className="whitespace-pre-wrap">
                  {paragraph}
                </p>
              ))}
            </BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
    </MessageScrollerItem>
  );
}
