import { AppleIcon, BananaIcon, CherryIcon } from "lucide-react";

import { ComponentPage, Example } from "@/components/example";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const fruits = [
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
  { label: "Blueberry", value: "blueberry" },
  { label: "Grapes", value: "grapes" },
  { label: "Pineapple", value: "pineapple" },
];

const vegetables = [
  { label: "Carrot", value: "carrot", disabled: false },
  { label: "Broccoli", value: "broccoli", disabled: true },
  { label: "Spinach", value: "spinach", disabled: false },
];

const fruitsWithIcon = [
  { label: "Apple", value: "apple", Icon: AppleIcon },
  { label: "Banana", value: "banana", Icon: BananaIcon },
  { label: "Cherry", value: "cherry", Icon: CherryIcon },
];

const timezones = [
  { label: "Indonesia Central Standard Time", value: "ist_indonesia" },
  { label: "Greenwich Mean Time", value: "gmt" },
  { label: "East Africa Time", value: "eat" },
];

const rows = Array.from({ length: 40 }, (_, index) => ({
  label: `Row ${index + 1}`,
  value: `row-${index + 1}`,
}));

function FruitContent({ alignItemWithTrigger }: { alignItemWithTrigger?: boolean }) {
  return (
    <SelectContent alignItemWithTrigger={alignItemWithTrigger}>
      <SelectGroup>
        {fruits.map(({ label, value }) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectGroup>
    </SelectContent>
  );
}

export default function SelectPage() {
  return (
    <ComponentPage slug="select">
      <Example name="Default">
        <Select items={fruits}>
          <SelectTrigger className="w-full max-w-48" aria-label="Fruit">
            <SelectValue placeholder="Select a fruit" />
          </SelectTrigger>
          <FruitContent />
        </Select>
      </Example>
      <Example name="With Value">
        <Select items={fruits} defaultValue="banana">
          <SelectTrigger className="w-full max-w-48" aria-label="Fruit">
            <SelectValue />
          </SelectTrigger>
          <FruitContent />
        </Select>
      </Example>
      <Example name="Size">
        <div className="flex flex-wrap items-start gap-2">
          <Select items={fruits} defaultValue="apple">
            <SelectTrigger size="sm" aria-label="Small">
              <SelectValue />
            </SelectTrigger>
            <FruitContent />
          </Select>
          <Select items={fruits} defaultValue="apple">
            <SelectTrigger aria-label="Default">
              <SelectValue />
            </SelectTrigger>
            <FruitContent />
          </Select>
        </div>
      </Example>
      <Example name="Groups">
        <Select items={[...fruits, ...vegetables]}>
          <SelectTrigger className="w-full max-w-48" aria-label="Food">
            <SelectValue placeholder="Select a food" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Fruits</SelectLabel>
              {fruits.map(({ label, value }) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectGroup>
            <SelectSeparator />
            <SelectGroup>
              <SelectLabel>Vegetables</SelectLabel>
              {vegetables.map(({ label, value, disabled }) => (
                <SelectItem key={value} value={value} disabled={disabled}>
                  {label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </Example>
      <Example name="With Icon">
        <Select items={fruitsWithIcon} defaultValue="apple">
          <SelectTrigger className="w-full max-w-48" aria-label="Fruit">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {fruitsWithIcon.map(({ label, value, Icon }) => (
                <SelectItem key={value} value={value}>
                  <Icon />
                  {label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </Example>
      <Example name="Below Trigger">
        <Select items={fruits} defaultValue="banana">
          <SelectTrigger className="w-full max-w-48" aria-label="Fruit">
            <SelectValue />
          </SelectTrigger>
          <FruitContent alignItemWithTrigger={false} />
        </Select>
      </Example>
      <Example name="Scrollable">
        <Select items={rows}>
          <SelectTrigger className="w-full max-w-48" aria-label="Row">
            <SelectValue placeholder="Select a row" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {rows.map(({ label, value }) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </Example>
      <Example name="Long Text">
        <Select items={timezones} defaultValue="ist_indonesia">
          <SelectTrigger className="w-full max-w-48" aria-label="Timezone">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {timezones.map(({ label, value }) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </Example>
      <Example name="Disabled">
        <div className="flex flex-col gap-2">
          <Select items={fruits} disabled>
            <SelectTrigger className="w-full max-w-48" aria-label="Fruit">
              <SelectValue placeholder="Select a fruit" />
            </SelectTrigger>
            <FruitContent />
          </Select>
          <Select items={fruits} defaultValue="banana" disabled>
            <SelectTrigger className="w-full max-w-48" aria-label="Fruit">
              <SelectValue />
            </SelectTrigger>
            <FruitContent />
          </Select>
        </div>
      </Example>
      <Example name="Invalid">
        <Select items={fruits}>
          <SelectTrigger className="w-full max-w-48" aria-label="Fruit" aria-invalid>
            <SelectValue placeholder="Select a fruit" />
          </SelectTrigger>
          <FruitContent />
        </Select>
      </Example>
    </ComponentPage>
  );
}
