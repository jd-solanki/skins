import { ArrowUpRightIcon, CircleAlertIcon, CircleCheckIcon, GlobeIcon } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Message, MessageContent } from "@/components/ui/message";
import { Trace, TraceIcon, TraceLine, TraceTitle } from "@/components/ui/trace";

import { Output, Question, Step } from "./turn";

const sources = [
  { url: "https://pnpm.io/cli/install#--frozen-lockfile", title: "pnpm install | pnpm.io" },
  {
    url: "https://pnpm.io/continuous-integration",
    title: "Continuous Integration | pnpm.io",
  },
];

/** The docs stream this turn through the AI SDK. Here it is finished from the start. */
export function TraceDemo() {
  const [replays, setReplays] = useState(0);
  return (
    <div className="flex min-h-72 w-full max-w-sm flex-col gap-4 py-6 text-sm">
      <Question>Why does pnpm install fail in CI?</Question>
      <Message key={replays}>
        <MessageContent className="gap-4">
          <Trace>
            <Step icon={<CircleCheckIcon />} title="Thought for 5s">
              CI installs with a frozen lockfile, so the install stops when package.json and
              pnpm-lock.yaml disagree. I should check what the last commit changed, then reproduce
              the install.
            </Step>
            <Step icon={<CircleCheckIcon />} title="Ran pnpm --version">
              <Output>10.18.0</Output>
            </Step>
            <Step
              icon={<CircleCheckIcon />}
              title="Ran git diff --stat HEAD~1 -- package.json pnpm-lock.yaml"
              defaultOpen
            >
              <Output>
                {" package.json | 2 +-\n 1 file changed, 1 insertion(+), 1 deletion(-)"}
              </Output>
            </Step>
            <Step
              icon={<CircleAlertIcon />}
              title="Failed to run pnpm install --frozen-lockfile"
              failed
            >
              <Output variant="destructive">
                {
                  'ERR_PNPM_OUTDATED_LOCKFILE  Cannot install with "frozen-lockfile" because pnpm-lock.yaml is not up to date with package.json'
                }
              </Output>
            </Step>
            <Step icon={<GlobeIcon />} title={`Used ${sources.length} sources`}>
              <Trace>
                {sources.map(({ url, title }) => (
                  <a key={url} href={url} target="_blank" rel="noreferrer">
                    <TraceLine>
                      <TraceIcon>
                        <GlobeIcon />
                      </TraceIcon>
                      <TraceTitle>
                        {title}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </TraceTitle>
                      <TraceIcon>
                        <ArrowUpRightIcon />
                      </TraceIcon>
                    </TraceLine>
                  </a>
                ))}
              </Trace>
            </Step>
          </Trace>
          <p>
            The last commit bumped a version in package.json without updating pnpm-lock.yaml, so the
            frozen install fails. Run pnpm install locally and commit the lockfile.
          </p>
        </MessageContent>
      </Message>
      <Button
        variant="outline"
        size="sm"
        className="mt-auto self-start"
        onClick={() => setReplays(replays + 1)}
      >
        Replay
      </Button>
    </div>
  );
}
