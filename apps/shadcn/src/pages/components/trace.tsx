import {
  ArrowUpRightIcon,
  BrainIcon,
  ChevronRightIcon,
  CircleAlertIcon,
  CircleCheckIcon,
  CircleIcon,
  FilePenIcon,
  FileTextIcon,
  FolderSearchIcon,
  GitBranchIcon,
  GlobeIcon,
  LoaderCircleIcon,
  SearchIcon,
  TerminalIcon,
} from "lucide-react";

import { ComponentPage, Example } from "@/components/example";
import { Badge } from "@/components/ui/badge";
import { CodeBlock, CodeBlockContent } from "@/components/ui/code-block";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/components/ui/trace";
import { TraceCommit } from "@/examples/trace/trace-commit";
import { TraceDemo } from "@/examples/trace/trace-demo";
import { TraceOpen } from "@/examples/trace/trace-open";
import { TraceThinking } from "@/examples/trace/trace-thinking";
import { TraceToolCalls } from "@/examples/trace/trace-tool-calls";

const results = [
  {
    title: "Caching build outputs",
    url: "https://nextjs.org/docs/app/guides/caching",
  },
  {
    title: "Image optimization reference",
    url: "https://nextjs.org/docs/app/api-reference/components/image",
  },
  {
    title: "Deploy hooks and cache keys",
    url: "https://vercel.com/docs/deploy-hooks",
  },
];

const sources = [
  {
    title: "Install Astro | docs.astro.build",
    href: "https://docs.astro.build/en/install-and-setup/",
  },
  {
    title: "create-astro | npmjs.com",
    href: "https://www.npmjs.com/package/create-astro",
  },
  {
    title: "Settings: minimumReleaseAge | pnpm.io",
    href: "https://pnpm.io/settings#minimumreleaseage",
  },
];

export default function TracePage() {
  return (
    <ComponentPage slug="trace">
      <Example name="Demo" docs="trace-demo">
        <TraceDemo />
      </Example>
      <Example name="Trace Line" docs="trace-static">
        {" "}
        <Trace className="max-w-sm">
          <TraceLine>
            <TraceIcon>
              <GitBranchIcon />
            </TraceIcon>
            <TraceTitle>Created branch fix/frozen-lockfile</TraceTitle>
          </TraceLine>
        </Trace>
      </Example>
      <Example name="Status" docs="trace-status">
        {" "}
        <Trace className="max-w-sm">
          <TraceLine>
            <TraceIcon>
              <CircleCheckIcon />
            </TraceIcon>
            <TraceTitle>Ran pnpm install</TraceTitle>
          </TraceLine>
          <TraceLine status="error">
            <TraceIcon>
              <CircleAlertIcon />
            </TraceIcon>
            <TraceTitle>Failed to run pnpm lint</TraceTitle>
          </TraceLine>
          <TraceLine status="running">
            <TraceIcon>
              <LoaderCircleIcon className="animate-spin" />
            </TraceIcon>
            <TraceTitle>Running pnpm build</TraceTitle>
          </TraceLine>
          <TraceLine status="pending">
            <TraceIcon>
              <CircleIcon />
            </TraceIcon>
            <TraceTitle>Run pnpm test</TraceTitle>
          </TraceLine>
        </Trace>
      </Example>
      <Example name="Description" docs="trace-description">
        {" "}
        <Trace className="max-w-sm">
          <TraceLine>
            <TraceIcon>
              <FilePenIcon />
            </TraceIcon>
            <TraceTitle>Edited components/settings/notification-preferences-form.tsx</TraceTitle>
            <TraceDescription className="font-mono">+48 −12</TraceDescription>
          </TraceLine>
          <TraceLine>
            <TraceIcon>
              <TerminalIcon />
            </TraceIcon>
            <TraceTitle>Ran pnpm test</TraceTitle>
            <TraceDescription>14s</TraceDescription>
          </TraceLine>
          <TraceLine>
            <TraceIcon>
              <SearchIcon />
            </TraceIcon>
            <TraceTitle>Searched for useChat</TraceTitle>
            <TraceDescription>8 results</TraceDescription>
          </TraceLine>
        </Trace>
      </Example>
      <Example name="Collapsible" docs="trace-collapsible">
        {" "}
        <div className="w-full max-w-sm">
          <TraceCollapsible>
            <TraceCollapsibleTrigger>
              <TraceLine>
                <TraceIcon>
                  <TerminalIcon />
                </TraceIcon>
                <TraceTitle>Ran node --version</TraceTitle>
              </TraceLine>
            </TraceCollapsibleTrigger>
            <TraceCollapsibleContent>
              <CodeBlock size="sm">
                <CodeBlockContent wrap className="max-h-64">
                  {"$ node --version\nv24.18.0"}
                </CodeBlockContent>
              </CodeBlock>
            </TraceCollapsibleContent>
          </TraceCollapsible>
        </div>
      </Example>
      <Example name="Open State" docs="trace-open">
        <TraceOpen />
      </Example>
      <Example name="Link" docs="trace-link">
        {" "}
        <Trace className="max-w-sm">
          <a href="#link">
            <TraceLine>
              <TraceIcon>
                <FileTextIcon />
              </TraceIcon>
              <TraceTitle>Read apps/v4/lib/docs.ts</TraceTitle>
              <TraceIcon>
                <ChevronRightIcon />
              </TraceIcon>
            </TraceLine>
          </a>
          <a href="https://docs.astro.build/en/install-and-setup/" target="_blank" rel="noreferrer">
            <TraceLine>
              <TraceIcon>
                <GlobeIcon />
              </TraceIcon>
              <TraceTitle>
                Install Astro | docs.astro.build
                <span className="sr-only"> (opens in a new tab)</span>
              </TraceTitle>
              <TraceIcon>
                <ArrowUpRightIcon />
              </TraceIcon>
            </TraceLine>
          </a>
        </Trace>
      </Example>
      <Example name="Dialog" docs="trace-dialog">
        {" "}
        <Trace className="max-w-sm">
          <Dialog>
            <DialogTrigger>
              <TraceLine>
                <TraceIcon>
                  <GlobeIcon />
                </TraceIcon>
                <TraceTitle>Searched the web for cache keys</TraceTitle>
                <TraceIcon>
                  <ChevronRightIcon />
                </TraceIcon>
              </TraceLine>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Searched the web for cache keys</DialogTitle>
                <DialogDescription>Three results were used in the response.</DialogDescription>
              </DialogHeader>
              <Trace>
                {results.map((result) => (
                  <a key={result.url} href={result.url} target="_blank" rel="noreferrer">
                    <TraceLine>
                      <TraceIcon>
                        <GlobeIcon />
                      </TraceIcon>
                      <TraceTitle>
                        {result.title}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </TraceTitle>
                      <TraceIcon>
                        <ArrowUpRightIcon />
                      </TraceIcon>
                    </TraceLine>
                  </a>
                ))}
              </Trace>
            </DialogContent>
          </Dialog>
        </Trace>
      </Example>
      <Example name="Sheet" docs="trace-sheet">
        {" "}
        <Trace className="max-w-sm">
          <Sheet>
            <SheetTrigger>
              <TraceLine>
                <TraceIcon>
                  <FolderSearchIcon />
                </TraceIcon>
                <TraceTitle>Explored 4 files</TraceTitle>
                <TraceIcon>
                  <ChevronRightIcon />
                </TraceIcon>
              </TraceLine>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Explored 4 files</SheetTitle>
                <SheetDescription>Files read while preparing the response.</SheetDescription>
              </SheetHeader>
              <ul className="flex flex-col gap-2 px-6 font-mono text-xs">
                <li>apps/v4/lib/docs.ts</li>
                <li>apps/v4/lib/components.ts</li>
                <li>apps/v4/next.config.mjs</li>
                <li>apps/v4/package.json</li>
              </ul>
            </SheetContent>
          </Sheet>
        </Trace>
      </Example>
      <Example name="Group" docs="trace-group">
        {" "}
        <Trace className="max-w-sm">
          <TraceLine>
            <TraceIcon>
              <SearchIcon />
            </TraceIcon>
            <TraceTitle>Searched for minimumReleaseAge</TraceTitle>
          </TraceLine>
          <TraceLine>
            <TraceIcon>
              <FileTextIcon />
            </TraceIcon>
            <TraceTitle>Read pnpm-workspace.yaml</TraceTitle>
          </TraceLine>
          <TraceLine>
            <TraceIcon>
              <TerminalIcon />
            </TraceIcon>
            <TraceTitle>Ran pnpm install</TraceTitle>
          </TraceLine>
        </Trace>
      </Example>
      <Example name="Sources" docs="trace-sources">
        {" "}
        <div className="w-full max-w-sm">
          <TraceCollapsible defaultOpen>
            <TraceCollapsibleTrigger>
              <TraceLine>
                <TraceIcon>
                  <GlobeIcon />
                </TraceIcon>
                <TraceTitle>Used {sources.length} sources</TraceTitle>
              </TraceLine>
            </TraceCollapsibleTrigger>
            <TraceCollapsibleContent>
              <Trace>
                {sources.map((source) => (
                  <a key={source.href} href={source.href} target="_blank" rel="noreferrer">
                    <TraceLine>
                      <TraceIcon>
                        <GlobeIcon />
                      </TraceIcon>
                      <TraceTitle>
                        {source.title}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </TraceTitle>
                      <TraceIcon>
                        <ArrowUpRightIcon />
                      </TraceIcon>
                    </TraceLine>
                  </a>
                ))}
              </Trace>
            </TraceCollapsibleContent>
          </TraceCollapsible>
        </div>
      </Example>
      <Example name="Chain of Thought" docs="trace-steps">
        {" "}
        <div className="w-full max-w-sm">
          <TraceCollapsible defaultOpen>
            <TraceCollapsibleTrigger>
              <TraceLine status="running">
                <TraceTitle>Looking into the slow deploy</TraceTitle>
              </TraceLine>
            </TraceCollapsibleTrigger>
            <TraceCollapsibleContent keepMounted>
              <Trace>
                <TraceCollapsible>
                  <TraceCollapsibleTrigger>
                    <TraceLine>
                      <TraceIcon>
                        <SearchIcon />
                      </TraceIcon>
                      <TraceTitle>Searched for the checkout build log</TraceTitle>
                    </TraceLine>
                  </TraceCollapsibleTrigger>
                  <TraceCollapsibleContent className="flex flex-wrap gap-1.5">
                    <Badge variant="secondary">vercel.com</Badge>
                    <Badge variant="secondary">github.com</Badge>
                  </TraceCollapsibleContent>
                </TraceCollapsible>
                <a href="#steps">
                  <TraceLine>
                    <TraceIcon>
                      <FileTextIcon />
                    </TraceIcon>
                    <TraceTitle>Read the last twelve deploys</TraceTitle>
                    <TraceIcon>
                      <ChevronRightIcon />
                    </TraceIcon>
                  </TraceLine>
                </a>
                <TraceCollapsible>
                  <TraceCollapsibleTrigger>
                    <TraceLine status="running">
                      <TraceIcon>
                        <SearchIcon />
                      </TraceIcon>
                      <TraceTitle>Searching for the cache key</TraceTitle>
                    </TraceLine>
                  </TraceCollapsibleTrigger>
                  <TraceCollapsibleContent>
                    <CodeBlock size="sm">
                      <CodeBlockContent wrap className="max-h-64">
                        cache key image optimization
                      </CodeBlockContent>
                    </CodeBlock>
                  </TraceCollapsibleContent>
                </TraceCollapsible>
              </Trace>
            </TraceCollapsibleContent>
          </TraceCollapsible>
        </div>
      </Example>
      <Example name="Commit" docs="trace-commit">
        <TraceCommit />
      </Example>
      <Example name="Whole Turn" docs="trace-turn">
        {" "}
        <div className="w-full max-w-sm">
          <TraceCollapsible defaultOpen>
            <TraceCollapsibleTrigger>
              <TraceLine status="error">
                <TraceTitle>Worked for 2m 4s, 1 command failed</TraceTitle>
              </TraceLine>
            </TraceCollapsibleTrigger>
            <TraceCollapsibleContent keepMounted className="flex flex-col gap-2">
              <Trace>
                <TraceCollapsible>
                  <TraceCollapsibleTrigger>
                    <TraceLine>
                      <TraceIcon>
                        <BrainIcon />
                      </TraceIcon>
                      <TraceTitle>Thought</TraceTitle>
                      <TraceDescription>12s</TraceDescription>
                    </TraceLine>
                  </TraceCollapsibleTrigger>
                  <TraceCollapsibleContent className="whitespace-pre-wrap">
                    I should check which package managers are installed before I scaffold anything.
                  </TraceCollapsibleContent>
                </TraceCollapsible>
                <TraceCollapsible defaultOpen>
                  <TraceCollapsibleTrigger>
                    <TraceLine status="error">
                      <TraceIcon>
                        <TerminalIcon />
                      </TraceIcon>
                      <TraceTitle>Ran 2 commands, 1 failed</TraceTitle>
                    </TraceLine>
                  </TraceCollapsibleTrigger>
                  <TraceCollapsibleContent keepMounted>
                    <Trace>
                      <TraceLine>
                        <TraceIcon>
                          <TerminalIcon />
                        </TraceIcon>
                        <TraceTitle>Ran node --version</TraceTitle>
                      </TraceLine>
                      <TraceCollapsible>
                        <TraceCollapsibleTrigger>
                          <TraceLine status="error">
                            <TraceIcon>
                              <TerminalIcon />
                            </TraceIcon>
                            <TraceTitle>Failed to run pnpm --version</TraceTitle>
                          </TraceLine>
                        </TraceCollapsibleTrigger>
                        <TraceCollapsibleContent>
                          <CodeBlock size="sm" variant="destructive">
                            <CodeBlockContent wrap className="max-h-64">
                              command not found: pnpm
                            </CodeBlockContent>
                          </CodeBlock>
                        </TraceCollapsibleContent>
                      </TraceCollapsible>
                    </Trace>
                  </TraceCollapsibleContent>
                </TraceCollapsible>
              </Trace>
              <p>Node is installed and pnpm is not. Reading the docs config.</p>
              <Trace>
                <a href="#turn">
                  <TraceLine>
                    <TraceIcon>
                      <FileTextIcon />
                    </TraceIcon>
                    <TraceTitle>Read apps/v4/lib/docs.ts</TraceTitle>
                    <TraceIcon>
                      <ChevronRightIcon />
                    </TraceIcon>
                  </TraceLine>
                </a>
              </Trace>
            </TraceCollapsibleContent>
          </TraceCollapsible>
        </div>
      </Example>
      <Example name="Reasoning" docs="trace-thinking">
        <TraceThinking />
      </Example>
      <Example name="Tool" docs="trace-tool-calls">
        <TraceToolCalls />
      </Example>
      <Example name="Thinking">
        <Trace className="max-w-sm">
          <TraceCollapsible defaultOpen>
            <TraceCollapsibleTrigger>
              <TraceLine status="running">
                <TraceIcon>
                  <BrainIcon />
                </TraceIcon>
                <TraceTitle>Thinking…</TraceTitle>
              </TraceLine>
            </TraceCollapsibleTrigger>
            <TraceCollapsibleContent className="whitespace-pre-wrap">
              The build log shows install and compile finish in under a minute.
            </TraceCollapsibleContent>
          </TraceCollapsible>
        </Trace>
      </Example>
      <Example name="Card" noCounterpart="shadcn/ui's Trace has no variant with a frame." />
    </ComponentPage>
  );
}
