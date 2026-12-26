import { ArrowRightIcon, MinusIcon, PlusIcon, SearchIcon } from "lucide-react";

import { ComponentPage, Example } from "@/components/example";
import { Button } from "@/components/ui/button";
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from "@/components/ui/button-group";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const currencies = [
  { label: "USD", value: "usd" },
  { label: "EUR", value: "eur" },
];

export default function ButtonGroupPage() {
  return (
    <ComponentPage slug="button-group">
      <Example name="Default">
        <ButtonGroup>
          <Button variant="outline">Archive</Button>
          <Button variant="outline">Report</Button>
          <Button variant="outline">Snooze</Button>
        </ButtonGroup>
      </Example>
      <Example name="Size">
        <div className="flex flex-col items-start gap-4">
          <ButtonGroup>
            <Button variant="outline" size="sm">
              Small
            </Button>
            <Button variant="outline" size="sm">
              Group
            </Button>
            <Button variant="outline" size="icon-sm" aria-label="Add">
              <PlusIcon />
            </Button>
          </ButtonGroup>
          <ButtonGroup>
            <Button variant="outline" size="lg">
              Large
            </Button>
            <Button variant="outline" size="lg">
              Group
            </Button>
            <Button variant="outline" size="icon-lg" aria-label="Add">
              <PlusIcon />
            </Button>
          </ButtonGroup>
        </div>
      </Example>
      <Example name="Vertical">
        <ButtonGroup orientation="vertical" aria-label="Media controls">
          <Button variant="outline" size="icon" aria-label="Increase">
            <PlusIcon />
          </Button>
          <Button variant="outline" size="icon" aria-label="Decrease">
            <MinusIcon />
          </Button>
        </ButtonGroup>
      </Example>
      <Example name="Separator">
        <div className="flex flex-col items-start gap-4">
          <ButtonGroup>
            <Button variant="secondary">Copy</Button>
            <ButtonGroupSeparator />
            <Button variant="secondary">Paste</Button>
          </ButtonGroup>
          <ButtonGroup orientation="vertical">
            <Button variant="secondary">Copy</Button>
            <ButtonGroupSeparator orientation="horizontal" />
            <Button variant="secondary">Paste</Button>
          </ButtonGroup>
        </div>
      </Example>
      <Example name="Nested">
        <ButtonGroup>
          <ButtonGroup>
            <Button variant="outline">1</Button>
            <Button variant="outline">2</Button>
          </ButtonGroup>
          <ButtonGroup>
            <Button variant="outline" size="icon" aria-label="Next">
              <ArrowRightIcon />
            </Button>
          </ButtonGroup>
        </ButtonGroup>
      </Example>
      <Example name="With Input">
        <ButtonGroup>
          <Input placeholder="Search..." />
          <Button variant="outline" size="icon" aria-label="Search">
            <SearchIcon />
          </Button>
        </ButtonGroup>
      </Example>
      <Example name="With Text">
        <ButtonGroup>
          <ButtonGroupText>https://</ButtonGroupText>
          <Input placeholder="example.com" />
        </ButtonGroup>
      </Example>
      <Example name="With Select">
        <ButtonGroup>
          <Select items={currencies} defaultValue="usd">
            <SelectTrigger aria-label="Currency">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {currencies.map(({ label, value }) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
          <Input placeholder="10.00" />
        </ButtonGroup>
      </Example>
    </ComponentPage>
  );
}
