import {
  BrainIcon,
  ChevronRightIcon,
  CircleAlertIcon,
  CircleCheckIcon,
  CircleIcon,
  FilePenIcon,
  FileTextIcon,
  LoaderCircleIcon,
  SearchIcon,
  TerminalIcon,
} from "lucide-react";
import type { ReactNode } from "react";

import { ComponentPage, Example } from "@/components/example";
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

interface LineProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  status?: "running" | "error" | "pending";
}

function Line({ icon, title, description, status }: LineProps) {
  return (
    <TraceLine status={status}>
      {icon && <TraceIcon>{icon}</TraceIcon>}
      <TraceTitle>{title}</TraceTitle>
      {description && <TraceDescription>{description}</TraceDescription>}
    </TraceLine>
  );
}

function Step({
  defaultOpen,
  children,
  ...line
}: LineProps & { defaultOpen?: boolean; children: ReactNode }) {
  return (
    <TraceCollapsible defaultOpen={defaultOpen}>
      <TraceCollapsibleTrigger>
        <Line {...line} />
      </TraceCollapsibleTrigger>
      <TraceCollapsibleContent className="whitespace-pre-wrap">{children}</TraceCollapsibleContent>
    </TraceCollapsible>
  );
}

export default function TracePage() {
  return (
    <ComponentPage slug="trace">
      <Example name="Status">
        <Trace className="max-w-sm text-sm">
          <Line icon={<CircleCheckIcon />} title="Ran pnpm install" />
          <Line status="error" icon={<CircleAlertIcon />} title="Failed to run pnpm lint" />
          <Line
            status="running"
            icon={<LoaderCircleIcon className="animate-spin" />}
            title="Running pnpm build"
          />
        </Trace>
      </Example>
      <Example name="Description">
        <Trace className="max-w-sm text-sm">
          <Line icon={<TerminalIcon />} title="Ran pnpm test" description="14s" />
          <Line icon={<SearchIcon />} title="Searched for useChat" description="8 results" />
        </Trace>
      </Example>
      <Example name="Long Title">
        <Trace className="max-w-sm text-sm">
          <Line
            icon={<FilePenIcon />}
            title="Edited components/settings/notification-preferences-form.tsx"
          />
          <Line
            icon={<FilePenIcon />}
            title="Edited components/settings/notification-preferences-form.tsx"
            description="+48 -12"
          />
        </Trace>
      </Example>
      <Example name="Collapsible">
        <Trace className="max-w-sm text-sm">
          <Step icon={<TerminalIcon />} title="Ran node --version">
            <p>v24.18.0</p>
          </Step>
          <Step status="error" icon={<CircleAlertIcon />} title="Failed to run pnpm --version">
            <p>command not found: pnpm</p>
          </Step>
          <Step
            status="running"
            icon={<LoaderCircleIcon className="animate-spin" />}
            title="Running npm --version"
          >
            <p>npm --version</p>
          </Step>
        </Trace>
      </Example>
      <Example name="Open">
        <Trace className="max-w-sm text-sm">
          <Step defaultOpen icon={<TerminalIcon />} title="Ran 2 commands" description="3s">
            <p>Node 24 and npm 11 are installed. The package manager pnpm is not installed yet.</p>
          </Step>
          <Line icon={<FileTextIcon />} title="Read pnpm-workspace.yaml" />
        </Trace>
      </Example>
      <Example name="Nested">
        <Trace className="max-w-sm text-sm">
          <Step defaultOpen title="Looked into the slow deploy">
            <Trace>
              <Line icon={<SearchIcon />} title="Searched for the build log" />
              <Step defaultOpen icon={<TerminalIcon />} title="Ran vercel inspect">
                <p>Image optimization takes almost four minutes.</p>
              </Step>
            </Trace>
          </Step>
        </Trace>
      </Example>
      <Example name="Reasoning">
        <Trace className="max-w-sm text-sm">
          <Step icon={<BrainIcon />} title="Thought for 12 seconds">
            <p>I should check which package managers are installed before I scaffold anything.</p>
          </Step>
        </Trace>
      </Example>
      <Example name="Thinking">
        <Trace className="max-w-sm text-sm">
          <Step defaultOpen status="running" icon={<BrainIcon />} title="Thinking…">
            <p>The build log shows install and compile finish in under a minute.</p>
          </Step>
        </Trace>
      </Example>
      <Example
        name="Pending"
        noCounterpart="Nuxt UI's ChatTool has no look for a step that has not started."
      >
        <Line status="pending" icon={<CircleIcon />} title="Run pnpm test" />
      </Example>
      <Example
        name="Link"
        noCounterpart="Nuxt UI's ChatTool only opens its own content. It cannot be a link, or the trigger of a dialog."
      >
        <Trace>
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
        </Trace>
      </Example>
      <Example name="Card" noCounterpart="shadcn/ui's Trace has no variant with a frame." />
    </ComponentPage>
  );
}
