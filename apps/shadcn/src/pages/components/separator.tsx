import { ComponentPage, Example } from "@/components/example";
import { Separator } from "@/components/ui/separator";

export default function SeparatorPage() {
  return (
    <ComponentPage slug="separator">
      <Example name="Default">
        <Separator />
      </Example>
      <Example name="Between Text">
        <div className="flex max-w-sm flex-col gap-4 text-sm">
          <div>The Foundation for your Design System</div>
          <Separator />
          <div>A set of components that you can customize, extend, and build on.</div>
        </div>
      </Example>
      <Example name="Vertical">
        <div className="flex h-5 items-center gap-4 text-sm">
          <div>Blog</div>
          <Separator orientation="vertical" />
          <div>Docs</div>
          <Separator orientation="vertical" />
          <div>Source</div>
        </div>
      </Example>
      <Example name="Menu">
        <div className="flex items-center gap-4 text-sm">
          <div className="flex flex-col gap-1">
            <span className="font-medium">Settings</span>
            <span className="text-xs">Manage preferences</span>
          </div>
          <Separator orientation="vertical" />
          <div className="flex flex-col gap-1">
            <span className="font-medium">Account</span>
            <span className="text-xs">Profile & security</span>
          </div>
        </div>
      </Example>
      <Example name="List">
        <div className="flex w-full max-w-sm flex-col gap-2 text-sm">
          <dl className="flex items-center justify-between">
            <dt>Item 1</dt>
            <dd>Value 1</dd>
          </dl>
          <Separator />
          <dl className="flex items-center justify-between">
            <dt>Item 2</dt>
            <dd>Value 2</dd>
          </dl>
          <Separator />
          <dl className="flex items-center justify-between">
            <dt>Item 3</dt>
            <dd>Value 3</dd>
          </dl>
        </div>
      </Example>
      <Example name="With Label" noCounterpart="shadcn/ui's Separator takes no content." />
      <Example name="Dashed" noCounterpart="shadcn/ui's Separator has no line styles." />
    </ComponentPage>
  );
}
