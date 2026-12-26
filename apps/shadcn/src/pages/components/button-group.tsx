import { IconPlus } from "@tabler/icons-react";
import { AudioLinesIcon, MinusIcon, PlusIcon, SearchIcon } from "lucide-react";

import { ComponentPage, Example } from "@/components/example";
import { Button } from "@/components/ui/button";
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from "@/components/ui/button-group";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { ButtonGroupDemo } from "@/examples/button-group/demo";
import { ButtonGroupDropdown } from "@/examples/button-group/dropdown";
import { ButtonGroupInputGroup } from "@/examples/button-group/input-group";
import { ButtonGroupPopover } from "@/examples/button-group/popover";
import { ButtonGroupSelect } from "@/examples/button-group/select";

export default function ButtonGroupPage() {
  return (
    <ComponentPage slug="button-group">
      <Example name="Demo" docs="button-group-demo">
        <ButtonGroupDemo />
      </Example>
      <Example name="Orientation" docs="button-group-orientation">
        <ButtonGroup orientation="vertical" aria-label="Media controls" className="h-fit">
          <Button variant="outline" size="icon">
            <PlusIcon />
          </Button>
          <Button variant="outline" size="icon">
            <MinusIcon />
          </Button>
        </ButtonGroup>
      </Example>
      <Example name="Size" docs="button-group-size">
        <div className="flex flex-col items-start gap-8">
          <ButtonGroup>
            <Button variant="outline" size="sm">
              Small
            </Button>
            <Button variant="outline" size="sm">
              Button
            </Button>
            <Button variant="outline" size="sm">
              Group
            </Button>
            <Button variant="outline" size="icon-sm">
              <PlusIcon />
            </Button>
          </ButtonGroup>
          <ButtonGroup>
            <Button variant="outline">Default</Button>
            <Button variant="outline">Button</Button>
            <Button variant="outline">Group</Button>
            <Button variant="outline" size="icon">
              <PlusIcon />
            </Button>
          </ButtonGroup>
          <ButtonGroup>
            <Button variant="outline" size="lg">
              Large
            </Button>
            <Button variant="outline" size="lg">
              Button
            </Button>
            <Button variant="outline" size="lg">
              Group
            </Button>
            <Button variant="outline" size="icon-lg">
              <PlusIcon />
            </Button>
          </ButtonGroup>
        </div>
      </Example>
      <Example name="Nested" docs="button-group-nested">
        <ButtonGroup>
          <ButtonGroup>
            <Button variant="outline" size="icon">
              <PlusIcon />
            </Button>
          </ButtonGroup>
          <ButtonGroup>
            <InputGroup>
              <InputGroupInput placeholder="Send a message..." />
              <Tooltip>
                <TooltipTrigger render={<InputGroupAddon align="inline-end" />}>
                  <AudioLinesIcon />
                </TooltipTrigger>
                <TooltipContent>Voice Mode</TooltipContent>
              </Tooltip>
            </InputGroup>
          </ButtonGroup>
        </ButtonGroup>
      </Example>
      <Example name="Separator" docs="button-group-separator">
        <ButtonGroup>
          <Button variant="secondary" size="sm">
            Copy
          </Button>
          <ButtonGroupSeparator />
          <Button variant="secondary" size="sm">
            Paste
          </Button>
        </ButtonGroup>
      </Example>
      <Example name="Split" docs="button-group-split">
        <ButtonGroup>
          <Button variant="secondary">Button</Button>
          <ButtonGroupSeparator />
          <Button size="icon" variant="secondary">
            <IconPlus />
          </Button>
        </ButtonGroup>
      </Example>
      <Example name="Input" docs="button-group-input">
        <ButtonGroup>
          <Input placeholder="Search..." />
          <Button variant="outline" aria-label="Search">
            <SearchIcon />
          </Button>
        </ButtonGroup>
      </Example>

      <Example name="Input Group" docs="button-group-input-group">
        <ButtonGroupInputGroup />
      </Example>
      <Example name="Dropdown Menu" docs="button-group-dropdown">
        <ButtonGroupDropdown />
      </Example>
      <Example name="Select" docs="button-group-select">
        <ButtonGroupSelect />
      </Example>
      <Example name="Popover" docs="button-group-popover">
        <ButtonGroupPopover />
      </Example>
      <Example name="Vertical Separator">
        <ButtonGroup orientation="vertical">
          <Button variant="secondary">Copy</Button>
          <ButtonGroupSeparator orientation="horizontal" />
          <Button variant="secondary">Paste</Button>
        </ButtonGroup>
      </Example>
      <Example name="With Text">
        <ButtonGroup>
          <ButtonGroupText>https://</ButtonGroupText>
          <Input placeholder="example.com" />
        </ButtonGroup>
      </Example>
    </ComponentPage>
  );
}
