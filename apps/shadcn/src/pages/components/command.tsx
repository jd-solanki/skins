import { ComponentPage, Example } from "@/components/example";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { CommandDemo } from "@/examples/command/demo";
import { CommandBasic } from "@/examples/command/basic";
import { CommandWithShortcuts } from "@/examples/command/shortcuts";
import { CommandWithGroups } from "@/examples/command/groups";
import { CommandManyItems } from "@/examples/command/scrollable";

export default function CommandPage() {
  return (
    <ComponentPage slug="command">
      <Example name="Demo" docs="command-demo">
        <CommandDemo />
      </Example>
      <Example name="Basic" docs="command-basic">
        <CommandBasic />
      </Example>
      <Example name="Shortcuts" docs="command-shortcuts">
        <CommandWithShortcuts />
      </Example>
      <Example name="Groups" docs="command-groups">
        <CommandWithGroups />
      </Example>
      <Example name="Scrollable" docs="command-scrollable">
        <CommandManyItems />
      </Example>
      <Example name="Checked">
        <Command className="max-w-sm border">
          <CommandInput placeholder="Search a language..." />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup>
              <CommandItem data-checked="true">English</CommandItem>
              <CommandItem>French</CommandItem>
              <CommandItem>German</CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </Example>
    </ComponentPage>
  );
}
