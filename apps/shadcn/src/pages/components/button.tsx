import { IconGitBranch, IconGitFork } from "@tabler/icons-react";
import {
  ArrowUpIcon,
  ArrowUpRightIcon,
  CircleFadingArrowUpIcon,
  GitBranchIcon,
} from "lucide-react";

import { ComponentPage, Example } from "@/components/example";
import { Button, buttonVariants } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { ButtonGroupDemo } from "@/examples/button-group/demo";

export default function ButtonPage() {
  return (
    <ComponentPage slug="button">
      <Example name="Demo" docs="button-demo">
        <div className="flex flex-wrap items-center gap-2 md:flex-row">
          <Button variant="outline">Button</Button>
          <Button variant="outline" size="icon" aria-label="Submit">
            <ArrowUpIcon />
          </Button>
        </div>
      </Example>
      <Example name="Size" docs="button-size">
        <div className="flex flex-col items-start gap-8 sm:flex-row">
          <div className="flex items-start gap-2">
            <Button size="xs" variant="outline">
              Extra Small
            </Button>
            <Button size="icon-xs" aria-label="Submit" variant="outline">
              <ArrowUpRightIcon />
            </Button>
          </div>
          <div className="flex items-start gap-2">
            <Button size="sm" variant="outline">
              Small
            </Button>
            <Button size="icon-sm" aria-label="Submit" variant="outline">
              <ArrowUpRightIcon />
            </Button>
          </div>
          <div className="flex items-start gap-2">
            <Button variant="outline">Default</Button>
            <Button size="icon" aria-label="Submit" variant="outline">
              <ArrowUpRightIcon />
            </Button>
          </div>
          <div className="flex items-start gap-2">
            <Button variant="outline" size="lg">
              Large
            </Button>
            <Button size="icon-lg" aria-label="Submit" variant="outline">
              <ArrowUpRightIcon />
            </Button>
          </div>
        </div>
      </Example>
      <Example name="Default" docs="button-default">
        <Button>Button</Button>
      </Example>
      <Example name="Outline" docs="button-outline">
        <Button variant="outline">Outline</Button>
      </Example>
      <Example name="Secondary" docs="button-secondary">
        <Button variant="secondary">Secondary</Button>
      </Example>
      <Example name="Ghost" docs="button-ghost">
        <Button variant="ghost">Ghost</Button>
      </Example>
      <Example name="Destructive" docs="button-destructive">
        <Button variant="destructive">Destructive</Button>
      </Example>
      <Example name="Link" docs="button-link">
        <Button variant="link">Link</Button>
      </Example>
      <Example name="Icon" docs="button-icon">
        <Button variant="outline" size="icon">
          <CircleFadingArrowUpIcon />
        </Button>
      </Example>
      <Example name="With Icon" docs="button-with-icon">
        <div className="flex gap-2">
          <Button variant="outline">
            <IconGitBranch data-icon="inline-start" /> New Branch
          </Button>
          <Button variant="outline">
            Fork
            <IconGitFork data-icon="inline-end" />
          </Button>
        </div>
      </Example>
      <Example name="Rounded" docs="button-rounded">
        <div className="flex gap-2">
          <Button className="rounded-full">Get Started</Button>
          <Button variant="outline" size="icon" className="rounded-full">
            <ArrowUpIcon />
          </Button>
        </div>
      </Example>
      <Example name="Spinner" docs="button-spinner">
        <div className="flex gap-2">
          <Button variant="outline" disabled>
            <Spinner data-icon="inline-start" />
            Generating
          </Button>
          <Button variant="secondary" disabled>
            Downloading
            <Spinner data-icon="inline-start" />
          </Button>
        </div>
      </Example>
      <Example name="Group Demo" docs="button-group-demo">
        <ButtonGroupDemo />
      </Example>
      <Example name="As Link" docs="button-render">
        <a href="#" className={buttonVariants({ variant: "secondary", size: "sm" })}>
          Login
        </a>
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
    </ComponentPage>
  );
}
