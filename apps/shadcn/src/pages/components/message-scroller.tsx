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
import { MessageScrollerAnchoring } from "@/examples/message-scroller/message-scroller-anchoring";
import { MessageScrollerAnimation } from "@/examples/message-scroller/message-scroller-animation";
import { MessageScrollerCommands } from "@/examples/message-scroller/message-scroller-commands";
import { MessageScrollerDemo } from "@/examples/message-scroller/message-scroller-demo";
import { MessageScrollerGroupChat } from "@/examples/message-scroller/message-scroller-group-chat";
import { MessageScrollerLoadHistory } from "@/examples/message-scroller/message-scroller-load-history";
import { MessageScrollerOpeningPosition } from "@/examples/message-scroller/message-scroller-opening-position";
import { MessageScrollerPreviousContext } from "@/examples/message-scroller/message-scroller-previous-context";
import { MessageScrollerScrollable } from "@/examples/message-scroller/message-scroller-scrollable";
import { MessageScrollerStreaming } from "@/examples/message-scroller/message-scroller-streaming";
import { MessageScrollerVisibility } from "@/examples/message-scroller/message-scroller-visibility";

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
  avatars?: boolean;
  direction?: "start" | "end";
}

function Scroller({ avatars, direction }: ScrollerProps) {
  return (
    <div className="h-80 w-full max-w-sm">
      <MessageScrollerProvider defaultScrollPosition="end">
        <MessageScroller>
          <MessageScrollerViewport>
            <MessageScrollerContent className="p-4">
              {conversation.map(({ role, text }) => (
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
                      <Bubble variant={role === "user" ? "muted" : "ghost"}>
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
      <Example name="Demo" docs="message-scroller-demo">
        <MessageScrollerDemo />
      </Example>
      <Example name="Anchoring Turns" docs="message-scroller-anchoring">
        <MessageScrollerAnchoring />
      </Example>
      <Example name="Group Chat" docs="message-scroller-group-chat">
        <MessageScrollerGroupChat />
      </Example>
      <Example name="Keeping Context Visible" docs="message-scroller-previous-context">
        <MessageScrollerPreviousContext />
      </Example>
      <Example name="Following the Live Edge" docs="message-scroller-streaming">
        <MessageScrollerStreaming />
      </Example>
      <Example name="Opening Saved Threads" docs="message-scroller-opening-position">
        <MessageScrollerOpeningPosition />
      </Example>
      <Example name="Loading Earlier Messages" docs="message-scroller-load-history">
        <MessageScrollerLoadHistory />
      </Example>
      <Example name="Animating New Messages" docs="message-scroller-animation">
        <MessageScrollerAnimation />
      </Example>
      <Example name="Jumping to Messages" docs="message-scroller-commands">
        <MessageScrollerCommands />
      </Example>
      <Example name="Tracking the Reader's Position" docs="message-scroller-visibility">
        <MessageScrollerVisibility />
      </Example>
      <Example name="Reading Scroll State" docs="message-scroller-scrollable">
        <MessageScrollerScrollable />
      </Example>
      <Example name="With Avatars">
        <Scroller avatars />
      </Example>
      <Example
        name="Scroll to Start"
        noCounterpart="Nuxt UI's ChatMessages only has a button that scrolls to the end."
      >
        <Scroller direction="start" />
      </Example>
      <Example
        name="Indicator"
        noCounterpart="shadcn/ui's Message Scroller has no indicator for a reply that is on its way."
      />
    </ComponentPage>
  );
}
