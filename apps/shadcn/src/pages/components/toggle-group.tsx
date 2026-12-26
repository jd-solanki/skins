import { BoldIcon, ItalicIcon, UnderlineIcon } from "lucide-react";

import { ComponentPage, Example } from "@/components/example";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const sizes = ["sm", "default", "lg"] as const;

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
      <Example name="Default">
        <ToggleGroup multiple defaultValue={["bold"]}>
          <FormatItems />
        </ToggleGroup>
      </Example>
      <Example name="Outline">
        <ToggleGroup variant="outline" defaultValue={["top"]}>
          <SideItems />
        </ToggleGroup>
      </Example>
      <Example name="Size">
        <div className="flex flex-col items-start gap-4">
          {sizes.map((size) => (
            <ToggleGroup key={size} size={size} variant="outline" defaultValue={["top"]}>
              <SideItems />
            </ToggleGroup>
          ))}
        </div>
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
      <Example name="Vertical">
        <ToggleGroup orientation="vertical" multiple defaultValue={["bold", "italic"]}>
          <FormatItems />
        </ToggleGroup>
      </Example>
      <Example name="Vertical Attached">
        <ToggleGroup orientation="vertical" variant="outline" spacing={0} defaultValue={["top"]}>
          <SideItems />
        </ToggleGroup>
      </Example>
      <Example name="Disabled">
        <ToggleGroup disabled multiple defaultValue={["bold"]}>
          <FormatItems />
        </ToggleGroup>
      </Example>
    </ComponentPage>
  );
}
