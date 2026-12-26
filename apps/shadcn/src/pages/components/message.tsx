import { CopyIcon, RefreshCcwIcon, ThumbsDownIcon, ThumbsUpIcon } from "lucide-react";

import { ComponentPage, Example } from "@/components/example";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Button } from "@/components/ui/button";
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
} from "@/components/ui/message";

export default function MessagePage() {
  return (
    <ComponentPage slug="message">
      <Example name="Avatar">
        <div className="flex w-full max-w-sm flex-col gap-6">
          <Message>
            <MessageAvatar>
              <Avatar>
                <AvatarFallback>R</AvatarFallback>
              </Avatar>
            </MessageAvatar>
            <MessageContent>
              <Bubble variant="muted">
                <BubbleContent>
                  The build failed during dependency installation, so nothing was deployed.
                </BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
          <Message align="end">
            <MessageAvatar>
              <Avatar>
                <AvatarFallback>ME</AvatarFallback>
              </Avatar>
            </MessageAvatar>
            <MessageContent>
              <Bubble>
                <BubbleContent>Can you share the exact error?</BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
        </div>
      </Example>
      <Example name="Group">
        <MessageGroup className="w-full max-w-sm">
          <Message>
            <MessageAvatar />
            <MessageContent>
              <Bubble variant="muted">
                <BubbleContent>I checked the registry addresses.</BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
          <Message>
            <MessageAvatar>
              <Avatar>
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
            </MessageAvatar>
            <MessageContent>
              <Bubble variant="muted">
                <BubbleContent>
                  The component and example JSON now live under the UI registry.
                </BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
        </MessageGroup>
      </Example>
      <Example name="Header and Footer">
        <div className="flex w-full max-w-sm flex-col gap-8">
          <Message>
            <MessageContent>
              <MessageHeader>Olivia</MessageHeader>
              <Bubble variant="muted">
                <BubbleContent>I already checked the logs.</BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
          <Message align="end">
            <MessageContent>
              <MessageHeader>You</MessageHeader>
              <Bubble>
                <BubbleContent>Send the report to the team.</BubbleContent>
              </Bubble>
              <MessageFooter>Read yesterday</MessageFooter>
            </MessageContent>
          </Message>
        </div>
      </Example>
      <Example name="Header and Footer with Avatar">
        <div className="flex w-full max-w-sm flex-col gap-8">
          <Message>
            <MessageAvatar>
              <Avatar>
                <AvatarFallback>O</AvatarFallback>
              </Avatar>
            </MessageAvatar>
            <MessageContent>
              <MessageHeader>Olivia</MessageHeader>
              <Bubble variant="muted">
                <BubbleContent>I already checked the logs.</BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
          <Message align="end">
            <MessageAvatar>
              <Avatar>
                <AvatarFallback>ME</AvatarFallback>
              </Avatar>
            </MessageAvatar>
            <MessageContent>
              <MessageHeader>You</MessageHeader>
              <Bubble>
                <BubbleContent>Send the report to the team.</BubbleContent>
              </Bubble>
              <MessageFooter>Delivered</MessageFooter>
            </MessageContent>
          </Message>
        </div>
      </Example>
      <Example name="Actions">
        <div className="flex w-full max-w-sm flex-col gap-8">
          <Message>
            <MessageContent>
              <Bubble variant="muted">
                <BubbleContent>
                  The install failure is coming from the workspace package.
                </BubbleContent>
              </Bubble>
              <MessageFooter>
                <Button variant="ghost" size="icon" aria-label="Copy">
                  <CopyIcon />
                </Button>
                <Button variant="ghost" size="icon" aria-label="Like">
                  <ThumbsUpIcon />
                </Button>
                <Button variant="ghost" size="icon" aria-label="Dislike">
                  <ThumbsDownIcon />
                </Button>
              </MessageFooter>
            </MessageContent>
          </Message>
          <Message align="end">
            <MessageContent>
              <Bubble>
                <BubbleContent>Okay drop me a link. Taking a look...</BubbleContent>
              </Bubble>
              <MessageFooter>
                <Button variant="ghost" size="icon-xs" aria-label="Retry">
                  <RefreshCcwIcon />
                </Button>
              </MessageFooter>
            </MessageContent>
          </Message>
        </div>
      </Example>
      <Example name="Unframed">
        <div className="w-full max-w-sm">
          <Message>
            <MessageContent>
              <MessageHeader>Assistant</MessageHeader>
              <Bubble variant="ghost">
                <BubbleContent>
                  Image optimization is the bottleneck. Key its cache on the lockfile and the image
                  directory instead of the commit hash.
                </BubbleContent>
              </Bubble>
              <MessageFooter>
                <Button variant="ghost" size="icon" aria-label="Copy">
                  <CopyIcon />
                </Button>
              </MessageFooter>
            </MessageContent>
          </Message>
        </div>
      </Example>
    </ComponentPage>
  );
}
