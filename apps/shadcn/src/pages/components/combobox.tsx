import { GlobeIcon } from "lucide-react";
import { Fragment } from "react";

import { ComponentPage, Example } from "@/components/example";
import { Button } from "@/components/ui/button";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
  ComboboxTrigger,
  ComboboxValue,
  useComboboxAnchor,
} from "@/components/ui/combobox";
import { InputGroupAddon } from "@/components/ui/input-group";

const frameworks = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"];

const timezones = [
  { value: "Americas", items: ["(GMT-5) New York", "(GMT-8) Los Angeles", "(GMT-6) Chicago"] },
  { value: "Europe", items: ["(GMT+0) London", "(GMT+1) Paris", "(GMT+1) Berlin"] },
  { value: "Asia/Pacific", items: ["(GMT+9) Tokyo", "(GMT+8) Shanghai", "(GMT+4) Dubai"] },
];

function FrameworkList() {
  return (
    <>
      <ComboboxEmpty>No items found.</ComboboxEmpty>
      <ComboboxList>
        {(item: string) => (
          <ComboboxItem key={item} value={item}>
            {item}
          </ComboboxItem>
        )}
      </ComboboxList>
    </>
  );
}

function MultipleCombobox() {
  const anchor = useComboboxAnchor();

  return (
    <Combobox multiple items={frameworks} defaultValue={["Next.js", "Nuxt.js"]}>
      <ComboboxChips ref={anchor} className="w-full max-w-64">
        <ComboboxValue>
          {(values: string[]) => (
            <Fragment>
              {values.map((value) => (
                <ComboboxChip key={value}>{value}</ComboboxChip>
              ))}
              <ComboboxChipsInput aria-label="Frameworks" />
            </Fragment>
          )}
        </ComboboxValue>
      </ComboboxChips>
      <ComboboxContent anchor={anchor}>
        <FrameworkList />
      </ComboboxContent>
    </Combobox>
  );
}

export default function ComboboxPage() {
  return (
    <ComponentPage slug="combobox">
      <Example name="Default">
        <Combobox items={frameworks}>
          <ComboboxInput placeholder="Select a framework" className="w-full max-w-64" />
          <ComboboxContent>
            <FrameworkList />
          </ComboboxContent>
        </Combobox>
      </Example>
      <Example name="Clear">
        <Combobox items={frameworks} defaultValue="Nuxt.js">
          <ComboboxInput placeholder="Select a framework" showClear className="w-full max-w-64" />
          <ComboboxContent>
            <FrameworkList />
          </ComboboxContent>
        </Combobox>
      </Example>
      <Example name="Groups">
        <Combobox items={timezones}>
          <ComboboxInput placeholder="Select a timezone" className="w-full max-w-64" />
          <ComboboxContent>
            <ComboboxEmpty>No timezones found.</ComboboxEmpty>
            <ComboboxList>
              {(group: (typeof timezones)[number], index: number) => (
                <ComboboxGroup key={group.value} items={group.items}>
                  <ComboboxLabel>{group.value}</ComboboxLabel>
                  <ComboboxCollection>
                    {(item: string) => (
                      <ComboboxItem key={item} value={item}>
                        {item}
                      </ComboboxItem>
                    )}
                  </ComboboxCollection>
                  {index < timezones.length - 1 && <ComboboxSeparator />}
                </ComboboxGroup>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </Example>
      <Example name="With Icon">
        <Combobox items={frameworks}>
          <ComboboxInput placeholder="Select a framework" className="w-full max-w-64">
            <InputGroupAddon>
              <GlobeIcon />
            </InputGroupAddon>
          </ComboboxInput>
          <ComboboxContent>
            <FrameworkList />
          </ComboboxContent>
        </Combobox>
      </Example>
      <Example name="Multiple">
        <MultipleCombobox />
      </Example>
      <Example name="Popup">
        <Combobox items={frameworks}>
          <ComboboxTrigger
            render={<Button variant="outline" className="w-64 justify-between font-normal" />}
          >
            <ComboboxValue placeholder="Select a framework" />
          </ComboboxTrigger>
          <ComboboxContent>
            <ComboboxInput showTrigger={false} placeholder="Search" />
            <FrameworkList />
          </ComboboxContent>
        </Combobox>
      </Example>
      <Example name="Disabled">
        <Combobox items={frameworks} defaultValue="Nuxt.js">
          <ComboboxInput placeholder="Select a framework" disabled className="w-full max-w-64" />
          <ComboboxContent>
            <FrameworkList />
          </ComboboxContent>
        </Combobox>
      </Example>
      <Example name="Invalid">
        <Combobox items={frameworks}>
          <ComboboxInput
            placeholder="Select a framework"
            aria-invalid="true"
            className="w-full max-w-64"
          />
          <ComboboxContent>
            <FrameworkList />
          </ComboboxContent>
        </Combobox>
      </Example>
    </ComponentPage>
  );
}
