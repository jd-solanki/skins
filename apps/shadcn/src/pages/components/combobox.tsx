import { ComponentPage, Example } from "@/components/example";
import { Button } from "@/components/ui/button";
import {
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
  ComboboxValue,
  Combobox,
} from "@/components/ui/combobox";
import { ComboboxDemo } from "@/examples/combobox/demo";
import { ComboboxBasic } from "@/examples/combobox/basic";
import { ComboboxMultiple } from "@/examples/combobox/multiple";
import { ComboboxWithClear } from "@/examples/combobox/clear";
import { ComboboxWithGroupsAndSeparator } from "@/examples/combobox/groups";
import { ComboboxWithCustomItems } from "@/examples/combobox/custom";
import { ComboboxInvalid } from "@/examples/combobox/invalid";
import { ComboboxDisabled } from "@/examples/combobox/disabled";
import { ComboboxAutoHighlight } from "@/examples/combobox/auto-highlight";
import { ComboboxPopup } from "@/examples/combobox/popup";
import { ComboxboxInputGroup } from "@/examples/combobox/input-group";

const frameworks = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"];

export default function ComboboxPage() {
  return (
    <ComponentPage slug="combobox">
      <Example name="Demo" docs="combobox-demo">
        <ComboboxDemo />
      </Example>
      <Example name="Basic" docs="combobox-basic">
        <ComboboxBasic />
      </Example>
      <Example name="Multiple" docs="combobox-multiple">
        <ComboboxMultiple />
      </Example>
      <Example name="Clear Button" docs="combobox-clear">
        <ComboboxWithClear />
      </Example>
      <Example name="Groups" docs="combobox-groups">
        <ComboboxWithGroupsAndSeparator />
      </Example>
      <Example name="Custom Items" docs="combobox-custom">
        <ComboboxWithCustomItems />
      </Example>
      <Example name="Invalid" docs="combobox-invalid">
        <ComboboxInvalid />
      </Example>
      <Example name="Disabled" docs="combobox-disabled">
        <ComboboxDisabled />
      </Example>
      <Example name="Auto Highlight" docs="combobox-auto-highlight">
        <ComboboxAutoHighlight />
      </Example>
      <Example name="Popup" docs="combobox-popup">
        <ComboboxPopup />
      </Example>
      <Example name="Input Group" docs="combobox-input-group">
        <ComboxboxInputGroup />
      </Example>
      <Example name="Popup With Placeholder">
        <Combobox items={frameworks}>
          <ComboboxTrigger
            render={<Button variant="outline" className="w-64 justify-between font-normal" />}
          >
            <ComboboxValue placeholder="Select a framework" />
          </ComboboxTrigger>
          <ComboboxContent>
            <ComboboxInput showTrigger={false} placeholder="Search" />
            <ComboboxEmpty>No items found.</ComboboxEmpty>
            <ComboboxList>
              {(item: string) => (
                <ComboboxItem key={item} value={item}>
                  {item}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </Example>
    </ComponentPage>
  );
}
