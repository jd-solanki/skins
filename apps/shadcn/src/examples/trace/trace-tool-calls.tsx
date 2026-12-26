import { TerminalIcon } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Message, MessageContent } from "@/components/ui/message";
import { Trace } from "@/components/ui/trace";

import { Output, Question, Step } from "./turn";

/** The docs stream this turn through the AI SDK. Here it is finished from the start. */
export function TraceToolCalls() {
  const [sent, setSent] = useState(true);
  return (
    <div className="flex min-h-72 w-full max-w-sm flex-col gap-4 py-6 text-sm">
      {sent && (
        <>
          <Question>Which package managers are installed?</Question>
          <Message>
            <MessageContent className="gap-4">
              <Trace>
                <Step icon={<TerminalIcon />} title="Ran node --version">
                  <Output>v24.18.0</Output>
                </Step>
                <Step icon={<TerminalIcon />} title="Ran npm --version">
                  <Output>11.6.2</Output>
                </Step>
                <Step icon={<TerminalIcon />} title="Failed to run pnpm --version" failed>
                  <Output>command not found: pnpm</Output>
                </Step>
              </Trace>
              <p>Node 24 and npm 11 are installed. pnpm is not.</p>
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
