import { BrainIcon } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Message, MessageContent } from "@/components/ui/message";
import { Trace } from "@/components/ui/trace";

import { Question, Step } from "./turn";

/** The docs stream this turn through the AI SDK. Here it is finished from the start. */
export function TraceThinking() {
  const [sent, setSent] = useState(true);
  return (
    <div className="flex min-h-72 w-full max-w-sm flex-col gap-4 py-6 text-sm">
      {sent && (
        <>
          <Question>Why is the checkout deploy so slow?</Question>
          <Message>
            <MessageContent className="gap-4">
              <Trace>
                <Step icon={<BrainIcon />} title="Thought">
                  The build log shows install and compile finish in under a minute. Image
                  optimization takes almost four, and it reruns on every deploy because the cache
                  key includes the commit hash.
                </Step>
              </Trace>
              <p>
                Image optimization is the bottleneck. Key its cache on the lockfile and the image
                directory instead of the commit hash.
              </p>
            </MessageContent>
          </Message>
        </>
      )}
      <Button
        variant="outline"
        size="sm"
        className="mt-auto self-start"
        onClick={() => setSent(!sent)}
      >
        {sent ? "Reset" : "Send message"}
      </Button>
    </div>
  );
}
