import { ComponentPage, Example } from "@/components/example";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Message, MessageAvatar, MessageContent } from "@/components/ui/message";
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller";

const conversation = [
  { role: "user", text: "We're seeing activation dip. Can you help me find the likely step?" },
  {
    role: "assistant",
    text: "The sharpest drop is between creating the workspace and inviting the first teammate. The invite step is where users pause.",
  },
  { role: "user", text: "What should I compare before we change the onboarding flow?" },
  {
    role: "assistant",
    text: "Compare users who choose a template before inviting teammates with users who start from a blank workspace and users who skip invites.",
  },
  { role: "user", text: "Can you turn that into an experiment?" },
  {
    role: "assistant",
    text: "Yes. Create a variant that shows a short checklist after workspace creation, then measure first invite completion and the return rate.",
  },
] as const;

interface ScrollerProps {
  messages: readonly (typeof conversation)[number][];
  userVariant?: "muted" | "default";
  avatars?: boolean;
  direction?: "start" | "end";
}

function Scroller({ messages, userVariant = "muted", avatars, direction }: ScrollerProps) {
  return (
    <div className="h-80 w-full max-w-sm">
      <MessageScrollerProvider defaultScrollPosition="end">
        <MessageScroller>
          <MessageScrollerViewport>
            <MessageScrollerContent className="p-4">
              {messages.map(({ role, text }) => (
                <MessageScrollerItem key={text} messageId={text}>
                  <Message align={role === "user" ? "end" : "start"}>
                    {avatars && (
                      <MessageAvatar>
                        <Avatar>
                          <AvatarFallback>{role === "user" ? "ME" : "AI"}</AvatarFallback>
                        </Avatar>
                      </MessageAvatar>
                    )}
                    <MessageContent>
                      <Bubble variant={role === "user" ? userVariant : "ghost"}>
                        <BubbleContent>
                          <p className="whitespace-pre-wrap">{text}</p>
                        </BubbleContent>
                      </Bubble>
                    </MessageContent>
                  </Message>
                </MessageScrollerItem>
              ))}
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton direction={direction} />
        </MessageScroller>
      </MessageScrollerProvider>
    </div>
  );
}

export default function MessageScrollerPage() {
  return (
    <ComponentPage slug="message-scroller">
      <Example name="Default">
        <Scroller messages={conversation} />
      </Example>
      <Example name="Short">
        <Scroller messages={conversation.slice(0, 2)} />
      </Example>
      <Example name="With Avatars">
        <Scroller messages={conversation} avatars />
      </Example>
      <Example name="Primary User Messages">
        <Scroller messages={conversation} userVariant="default" />
      </Example>
      <Example
        name="Scroll to Start"
        noCounterpart="Nuxt UI's ChatMessages only has a button that scrolls to the end."
      >
        <Scroller messages={conversation} direction="start" />
      </Example>
      <Example
        name="Indicator"
        noCounterpart="shadcn/ui's Message Scroller has no indicator for a reply that is on its way."
      />
    </ComponentPage>
  );
}
