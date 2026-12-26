import { ComponentPage, Example } from "@/components/example";
import { Progress, ProgressValue } from "@/components/ui/progress";

export default function ProgressPage() {
  return (
    <ComponentPage slug="progress">
      <Example name="Default">
        <Progress value={66} aria-label="Loading" />
      </Example>
      <Example name="Width">
        <Progress value={33} className="w-[60%]" aria-label="Loading" />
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
        name="With Label"
        noCounterpart="Nuxt UI's Progress has no label. Its status slot takes free content, which the app has to style."
      />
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
