import { ArrowUpIcon, ArrowUpRightIcon, GitBranchIcon, GitForkIcon } from "lucide-react";

import { ComponentPage, Example } from "@/components/example";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

export default function ButtonPage() {
  return (
    <ComponentPage slug="button">
      <Example name="Default">
        <Button>Button</Button>
      </Example>
      <Example name="Outline">
        <Button variant="outline">Outline</Button>
      </Example>
      <Example name="Secondary">
        <Button variant="secondary">Secondary</Button>
      </Example>
      <Example name="Ghost">
        <Button variant="ghost">Ghost</Button>
      </Example>
      <Example name="Destructive">
        <Button variant="destructive">Destructive</Button>
      </Example>
      <Example name="Link">
        <Button variant="link">Link</Button>
      </Example>
      <Example name="Size">
        <div className="flex flex-wrap items-start gap-2">
          <Button size="xs" variant="outline">
            Extra Small
          </Button>
          <Button size="sm" variant="outline">
            Small
          </Button>
          <Button variant="outline">Default</Button>
          <Button size="lg" variant="outline">
            Large
          </Button>
        </div>
      </Example>
      <Example name="Icon">
        <div className="flex flex-wrap items-start gap-2">
          <Button size="icon-xs" variant="outline" aria-label="Submit">
            <ArrowUpRightIcon />
          </Button>
          <Button size="icon-sm" variant="outline" aria-label="Submit">
            <ArrowUpRightIcon />
          </Button>
          <Button size="icon" variant="outline" aria-label="Submit">
            <ArrowUpRightIcon />
          </Button>
          <Button size="icon-lg" variant="outline" aria-label="Submit">
            <ArrowUpRightIcon />
          </Button>
        </div>
      </Example>
      <Example name="With Icon">
        <div className="flex flex-wrap items-start gap-2">
          <Button variant="outline">
            <GitBranchIcon data-icon="inline-start" /> New Branch
          </Button>
          <Button variant="outline">
            Fork <GitForkIcon data-icon="inline-end" />
          </Button>
        </div>
      </Example>
      <Example name="With Icon Sizes">
        <div className="flex flex-wrap items-start gap-2">
          <Button size="xs">
            <GitBranchIcon data-icon="inline-start" /> New Branch
          </Button>
          <Button size="sm">
            <GitBranchIcon data-icon="inline-start" /> New Branch
          </Button>
          <Button>
            <GitBranchIcon data-icon="inline-start" /> New Branch
          </Button>
          <Button size="lg">
            <GitBranchIcon data-icon="inline-start" /> New Branch
          </Button>
        </div>
      </Example>
      <Example name="Rounded">
        <Button variant="outline" size="icon" className="rounded-full" aria-label="Submit">
          <ArrowUpIcon />
        </Button>
      </Example>
      <Example name="Spinner">
        <div className="flex flex-wrap items-start gap-2">
          <Button variant="outline" disabled>
            <Spinner data-icon="inline-start" /> Generating
          </Button>
          <Button variant="secondary" disabled>
            Downloading <Spinner data-icon="inline-end" />
          </Button>
        </div>
      </Example>
      <Example name="Disabled">
        <div className="flex flex-wrap items-start gap-2">
          <Button disabled>Default</Button>
          <Button variant="outline" disabled>
            Outline
          </Button>
          <Button variant="secondary" disabled>
            Secondary
          </Button>
          <Button variant="ghost" disabled>
            Ghost
          </Button>
          <Button variant="destructive" disabled>
            Destructive
          </Button>
          <Button variant="link" disabled>
            Link
          </Button>
        </div>
      </Example>
      <Example name="As Link">
        <Button nativeButton={false} render={<a href="#login" />}>
          Login
        </Button>
      </Example>
    </ComponentPage>
  );
}
