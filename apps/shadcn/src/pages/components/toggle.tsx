import { BoldIcon, BookmarkIcon, ItalicIcon } from "lucide-react";

import { ComponentPage, Example } from "@/components/example";
import { Toggle } from "@/components/ui/toggle";

export default function TogglePage() {
  return (
    <ComponentPage slug="toggle">
      <Example name="Default">
        <Toggle>Italic</Toggle>
      </Example>
      <Example name="Outline">
        <Toggle variant="outline">Italic</Toggle>
      </Example>
      <Example name="Pressed">
        <div className="flex flex-wrap items-center gap-2">
          <Toggle defaultPressed>Default</Toggle>
          <Toggle variant="outline" defaultPressed>
            Outline
          </Toggle>
        </div>
      </Example>
      <Example name="With Icon">
        <div className="flex flex-wrap items-center gap-2">
          <Toggle>
            <ItalicIcon /> Italic
          </Toggle>
          <Toggle variant="outline">
            <BookmarkIcon /> Bookmark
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
      <Example name="Size">
        <div className="flex flex-wrap items-center gap-2">
          <Toggle variant="outline" size="sm">
            Small
          </Toggle>
          <Toggle variant="outline">Default</Toggle>
          <Toggle variant="outline" size="lg">
            Large
          </Toggle>
          <Toggle variant="outline" size="sm">
            S
          </Toggle>
          <Toggle variant="outline">M</Toggle>
          <Toggle variant="outline" size="lg">
            L
          </Toggle>
        </div>
      </Example>
      <Example name="Disabled">
        <div className="flex flex-wrap items-center gap-2">
          <Toggle disabled>Disabled</Toggle>
          <Toggle variant="outline" disabled>
            Disabled
          </Toggle>
          <Toggle variant="outline" disabled defaultPressed>
            Pressed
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
