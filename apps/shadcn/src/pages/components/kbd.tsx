import { SearchIcon } from "lucide-react";

import { ComponentPage, Example } from "@/components/example";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Kbd, KbdGroup } from "@/components/ui/kbd";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export default function KbdPage() {
  return (
    <ComponentPage slug="kbd">
      <Example name="Demo" docs="kbd-demo">
        <div className="flex flex-col items-center gap-4">
          <KbdGroup>
            <Kbd>⌘</Kbd>
            <Kbd>⇧</Kbd>
            <Kbd>⌥</Kbd>
            <Kbd>⌃</Kbd>
          </KbdGroup>
          <KbdGroup>
            <Kbd>Ctrl</Kbd>
            <span>+</span>
            <Kbd>B</Kbd>
          </KbdGroup>
        </div>
      </Example>
      <Example name="Group" docs="kbd-group">
        <div className="flex flex-col items-center gap-4">
          <p className="text-sm text-muted-foreground">
            Use{" "}
            <KbdGroup>
              <Kbd>Ctrl + B</Kbd>
              <Kbd>Ctrl + K</Kbd>
            </KbdGroup>{" "}
            to open the command palette
          </p>
        </div>
      </Example>
      <Example name="Button" docs="kbd-button">
        <Button variant="outline">
          Accept{" "}
          <Kbd data-icon="inline-end" className="translate-x-0.5">
            ⏎
          </Kbd>
        </Button>
      </Example>
      <Example name="Tooltip" docs="kbd-tooltip">
        <div className="flex flex-wrap gap-4">
          <ButtonGroup>
            <Tooltip>
              <TooltipTrigger render={<Button variant="outline" />}>Save</TooltipTrigger>
              <TooltipContent>
                Save Changes <Kbd>S</Kbd>
              </TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger render={<Button variant="outline" />}>Print</TooltipTrigger>
              <TooltipContent>
                Print Document{" "}
                <KbdGroup>
                  <Kbd>Ctrl</Kbd>
                  <Kbd>P</Kbd>
                </KbdGroup>
              </TooltipContent>
            </Tooltip>
          </ButtonGroup>
        </div>
      </Example>
      <Example name="Input Group" docs="kbd-input-group">
        <div className="flex w-full max-w-xs flex-col gap-6">
          <InputGroup>
            <InputGroupInput placeholder="Search..." />
            <InputGroupAddon>
              <SearchIcon />
            </InputGroupAddon>
            <InputGroupAddon align="inline-end">
              <Kbd>⌘</Kbd>
              <Kbd>K</Kbd>
            </InputGroupAddon>
          </InputGroup>
        </div>
      </Example>

      <Example name="Size" noCounterpart="shadcn/ui's Kbd has one size, Nuxt UI's md." />
      <Example
        name="Variant"
        noCounterpart="shadcn/ui's Kbd has one look, Nuxt UI's soft neutral."
      />
    </ComponentPage>
  );
}
