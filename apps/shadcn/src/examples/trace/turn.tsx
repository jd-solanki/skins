import type { ReactNode } from "react";

import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { CodeBlock, CodeBlockContent } from "@/components/ui/code-block";
import { Message, MessageContent } from "@/components/ui/message";
import {
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/components/ui/trace";

export function Question({ children }: { children: string }) {
  return (
    <Message align="end">
      <MessageContent>
        <Bubble align="end" variant="muted">
          <BubbleContent>{children}</BubbleContent>
        </Bubble>
      </MessageContent>
    </Message>
  );
}

interface StepProps {
  icon: ReactNode;
  title: string;
  failed?: boolean;
  defaultOpen?: boolean;
  children: ReactNode;
}

export function Step({ icon, title, failed, defaultOpen, children }: StepProps) {
  return (
    <TraceCollapsible defaultOpen={defaultOpen}>
      <TraceCollapsibleTrigger>
        <TraceLine status={failed ? "error" : undefined}>
          <TraceIcon>{icon}</TraceIcon>
          <TraceTitle>{title}</TraceTitle>
        </TraceLine>
      </TraceCollapsibleTrigger>
      <TraceCollapsibleContent className="whitespace-pre-wrap">{children}</TraceCollapsibleContent>
    </TraceCollapsible>
  );
}

export function Output({
  children,
  variant,
}: {
  children: string;
  variant?: "default" | "destructive";
}) {
  return (
    <CodeBlock size="sm" variant={variant}>
      <CodeBlockContent wrap className="max-h-64">
        {children}
      </CodeBlockContent>
    </CodeBlock>
  );
}
