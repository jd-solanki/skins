import * as React from "react";
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress";
import { Slider } from "@/components/ui/slider";
import { ComponentPage, Example } from "@/components/example";

function ProgressDemo() {
  // The docs start at 13 and move here after half a second, which no measurement can rely on.
  return <Progress value={66} className="w-[60%]" />;
}

function ProgressWithLabel() {
  return (
    <Progress value={56} className="w-full max-w-sm">
      <ProgressLabel>Upload progress</ProgressLabel>
      <ProgressValue />
    </Progress>
  );
}

function ProgressControlled() {
  const [value, setValue] = React.useState(50);

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Progress value={value} className="w-full" />
      <Slider
        value={value}
        onValueChange={(value) => setValue(value as number)}
        min={0}
        max={100}
        step={1}
      />
    </div>
  );
}

export default function ProgressPage() {
  return (
    <ComponentPage slug="progress">
      <Example name="Demo" docs="progress-demo">
        <ProgressDemo />
      </Example>
      <Example name="Label" docs="progress-label">
        <ProgressWithLabel />
      </Example>
      <Example name="Controlled" docs="progress-controlled">
        <ProgressControlled />
      </Example>
      <Example name="Empty and Full">
        <div className="flex flex-col gap-4">
          <Progress value={0} aria-label="Not started" />
          <Progress value={4} aria-label="Started" />
          <Progress value={100} aria-label="Finished" />
        </div>
      </Example>
      <Example name="With Value">
        <div className="flex w-full max-w-sm flex-col gap-4">
          <Progress value={56} aria-label="Upload progress">
            <ProgressValue />
          </Progress>
        </div>
      </Example>
      <Example
        name="Indeterminate"
        noCounterpart="shadcn/ui's bar stays empty while the value is unknown. Nuxt UI animates it."
      />
      <Example name="Steps" noCounterpart="shadcn/ui's Progress has no named steps." />
      <Example name="Size" noCounterpart="shadcn/ui's Progress has one size, Nuxt UI's md." />
      <Example name="Vertical" noCounterpart="shadcn/ui's Progress is horizontal only." />
    </ComponentPage>
  );
}
