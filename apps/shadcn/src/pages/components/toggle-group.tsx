import { Bold, BoldIcon, Italic, ItalicIcon, Underline, UnderlineIcon } from "lucide-react";

import { ComponentPage, Example } from "@/components/example";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { ToggleGroupFontWeightSelector } from "@/examples/toggle-group/font-weight-selector";

function FormatItems() {
  return (
    <>
      <ToggleGroupItem value="bold" aria-label="Toggle bold">
        <BoldIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Toggle italic">
        <ItalicIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Toggle underline">
        <UnderlineIcon />
      </ToggleGroupItem>
    </>
  );
}

function SideItems() {
  return (
    <>
      <ToggleGroupItem value="top">Top</ToggleGroupItem>
      <ToggleGroupItem value="bottom">Bottom</ToggleGroupItem>
      <ToggleGroupItem value="left">Left</ToggleGroupItem>
    </>
  );
}

export default function ToggleGroupPage() {
  return (
    <ComponentPage slug="toggle-group">
      <Example name="Demo" docs="toggle-group-demo">
        <ToggleGroup variant="outline" multiple>
          <ToggleGroupItem value="bold" aria-label="Toggle bold">
            <Bold />
          </ToggleGroupItem>
          <ToggleGroupItem value="italic" aria-label="Toggle italic">
            <Italic />
          </ToggleGroupItem>
          <ToggleGroupItem value="strikethrough" aria-label="Toggle strikethrough">
            <Underline />
          </ToggleGroupItem>
        </ToggleGroup>
      </Example>
      <Example name="Outline" docs="toggle-group-outline">
        <ToggleGroup variant="outline" defaultValue={["all"]}>
          <ToggleGroupItem value="all" aria-label="Toggle all">
            All
          </ToggleGroupItem>
          <ToggleGroupItem value="missed" aria-label="Toggle missed">
            Missed
          </ToggleGroupItem>
        </ToggleGroup>
      </Example>
      <Example name="Size" docs="toggle-group-sizes">
        <div className="flex flex-col gap-4">
          <ToggleGroup size="sm" defaultValue={["top"]} variant="outline">
            <ToggleGroupItem value="top" aria-label="Toggle top">
              Top
            </ToggleGroupItem>
            <ToggleGroupItem value="bottom" aria-label="Toggle bottom">
              Bottom
            </ToggleGroupItem>
            <ToggleGroupItem value="left" aria-label="Toggle left">
              Left
            </ToggleGroupItem>
            <ToggleGroupItem value="right" aria-label="Toggle right">
              Right
            </ToggleGroupItem>
          </ToggleGroup>
          <ToggleGroup defaultValue={["top"]} variant="outline">
            <ToggleGroupItem value="top" aria-label="Toggle top">
              Top
            </ToggleGroupItem>
            <ToggleGroupItem value="bottom" aria-label="Toggle bottom">
              Bottom
            </ToggleGroupItem>
            <ToggleGroupItem value="left" aria-label="Toggle left">
              Left
            </ToggleGroupItem>
            <ToggleGroupItem value="right" aria-label="Toggle right">
              Right
            </ToggleGroupItem>
          </ToggleGroup>
        </div>
      </Example>
      <Example name="Spacing" docs="toggle-group-spacing">
        <ToggleGroup size="sm" defaultValue={["top"]} variant="outline" spacing={2}>
          <ToggleGroupItem value="top" aria-label="Toggle top">
            Top
          </ToggleGroupItem>
          <ToggleGroupItem value="bottom" aria-label="Toggle bottom">
            Bottom
          </ToggleGroupItem>
          <ToggleGroupItem value="left" aria-label="Toggle left">
            Left
          </ToggleGroupItem>
          <ToggleGroupItem value="right" aria-label="Toggle right">
            Right
          </ToggleGroupItem>
        </ToggleGroup>
      </Example>
      <Example name="Vertical" docs="toggle-group-vertical">
        <ToggleGroup multiple orientation="vertical" spacing={1} defaultValue={["bold", "italic"]}>
          <ToggleGroupItem value="bold" aria-label="Toggle bold">
            <BoldIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="italic" aria-label="Toggle italic">
            <ItalicIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="underline" aria-label="Toggle underline">
            <UnderlineIcon />
          </ToggleGroupItem>
        </ToggleGroup>
      </Example>
      <Example name="Disabled" docs="toggle-group-disabled">
        <ToggleGroup disabled>
          <ToggleGroupItem value="bold" aria-label="Toggle bold">
            <Bold />
          </ToggleGroupItem>
          <ToggleGroupItem value="italic" aria-label="Toggle italic">
            <Italic />
          </ToggleGroupItem>
          <ToggleGroupItem value="strikethrough" aria-label="Toggle strikethrough">
            <Underline />
          </ToggleGroupItem>
        </ToggleGroup>
      </Example>

      <Example name="Custom" docs="toggle-group-font-weight-selector">
        <ToggleGroupFontWeightSelector />
      </Example>
      <Example name="Large">
        <ToggleGroup size="lg" variant="outline" defaultValue={["top"]}>
          <SideItems />
        </ToggleGroup>
      </Example>
      <Example name="Attached">
        <div className="flex flex-col items-start gap-4">
          <ToggleGroup variant="outline" spacing={0} defaultValue={["bottom"]}>
            <SideItems />
          </ToggleGroup>
          <ToggleGroup spacing={0} multiple defaultValue={["bold", "italic"]}>
            <FormatItems />
          </ToggleGroup>
        </div>
      </Example>
      <Example name="Vertical Default Spacing">
        <ToggleGroup orientation="vertical" multiple defaultValue={["bold", "italic"]}>
          <FormatItems />
        </ToggleGroup>
      </Example>
      <Example name="Vertical Attached">
        <ToggleGroup orientation="vertical" variant="outline" spacing={0} defaultValue={["top"]}>
          <SideItems />
        </ToggleGroup>
      </Example>
      <Example name="Disabled Pressed">
        <ToggleGroup disabled multiple defaultValue={["bold"]}>
          <FormatItems />
        </ToggleGroup>
      </Example>
    </ComponentPage>
  );
}
