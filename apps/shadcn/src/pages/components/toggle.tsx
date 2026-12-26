import { BoldIcon, BookmarkIcon, ItalicIcon } from "lucide-react";

import { ComponentPage, Example } from "@/components/example";
import { Toggle } from "@/components/ui/toggle";

export default function TogglePage() {
  return (
    <ComponentPage slug="toggle">
      <Example name="Demo" docs="toggle-demo">
        <Toggle aria-label="Toggle bookmark" size="sm" variant="outline">
          <BookmarkIcon className="group-aria-pressed/toggle:fill-foreground" />
          Bookmark
        </Toggle>
      </Example>
      <Example name="Outline" docs="toggle-outline">
        <div className="flex flex-wrap items-center gap-2">
          <Toggle variant="outline" aria-label="Toggle italic">
            <ItalicIcon />
            Italic
          </Toggle>
          <Toggle variant="outline" aria-label="Toggle bold">
            <BoldIcon />
            Bold
          </Toggle>
        </div>
      </Example>
      <Example name="With Text" docs="toggle-text">
        <Toggle aria-label="Toggle italic">
          <ItalicIcon />
          Italic
        </Toggle>
      </Example>
      <Example name="Size" docs="toggle-sizes">
        <div className="flex flex-wrap items-center gap-2">
          <Toggle variant="outline" aria-label="Toggle small" size="sm">
            Small
          </Toggle>
          <Toggle variant="outline" aria-label="Toggle default" size="default">
            Default
          </Toggle>
          <Toggle variant="outline" aria-label="Toggle large" size="lg">
            Large
          </Toggle>
        </div>
      </Example>
      <Example name="Disabled" docs="toggle-disabled">
        <div className="flex flex-wrap items-center gap-2">
          <Toggle aria-label="Toggle disabled" disabled>
            Disabled
          </Toggle>
          <Toggle variant="outline" aria-label="Toggle disabled outline" disabled>
            Disabled
          </Toggle>
        </div>
      </Example>

      <Example name="Pressed">
        <div className="flex flex-wrap items-center gap-2">
          <Toggle defaultPressed>Default</Toggle>
          <Toggle variant="outline" defaultPressed>
            Outline
          </Toggle>
          <Toggle variant="outline" disabled defaultPressed>
            Disabled
          </Toggle>
        </div>
      </Example>
      <Example name="Icon">
        <div className="flex flex-wrap items-center gap-2">
          <Toggle size="sm" aria-label="Toggle bold">
            <BoldIcon />
          </Toggle>
          <Toggle aria-label="Toggle bold">
            <BoldIcon />
          </Toggle>
          <Toggle size="lg" variant="outline" aria-label="Toggle bold">
            <BoldIcon />
          </Toggle>
        </div>
      </Example>
      <Example name="One Letter">
        <div className="flex flex-wrap items-center gap-2">
          <Toggle variant="outline" size="sm">
            S
          </Toggle>
          <Toggle variant="outline">M</Toggle>
          <Toggle variant="outline" size="lg">
            L
          </Toggle>
        </div>
      </Example>
      <Example
        name="Color"
        noCounterpart="shadcn/ui's Toggle has no colours and no filled variants."
      />
    </ComponentPage>
  );
}
