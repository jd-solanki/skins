import {
  CalculatorIcon,
  CalendarIcon,
  CreditCardIcon,
  SettingsIcon,
  SmileIcon,
  UserIcon,
} from "lucide-react";
import { Fragment, useState } from "react";

import { ComponentPage, Example } from "@/components/example";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";

const scrollableGroups = ["Files", "Views", "Tools"].map((heading) => ({
  heading,
  items: Array.from({ length: 6 }, (_, index) => `${heading} command ${index + 1}`),
}));

function SettingsGroup() {
  return (
    <CommandGroup heading="Settings">
      <CommandItem>
        <UserIcon />
        <span>Profile</span>
        <CommandShortcut>⌘P</CommandShortcut>
      </CommandItem>
      <CommandItem>
        <CreditCardIcon />
        <span>Billing</span>
        <CommandShortcut>⌘B</CommandShortcut>
      </CommandItem>
      <CommandItem>
        <SettingsIcon />
        <span>Settings</span>
        <CommandShortcut>⌘S</CommandShortcut>
      </CommandItem>
    </CommandGroup>
  );
}

function DialogCommand() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)} variant="outline">
        Open Menu
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <Command>
          <CommandInput placeholder="Type a command or search..." />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup heading="Suggestions">
              <CommandItem>Calendar</CommandItem>
              <CommandItem>Search Emoji</CommandItem>
              <CommandItem>Calculator</CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <SettingsGroup />
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  );
}

export default function CommandPage() {
  return (
    <ComponentPage slug="command">
      <Example name="Default">
        <Command className="max-w-sm border">
          <CommandInput placeholder="Type a command or search..." />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup heading="Suggestions">
              <CommandItem>
                <CalendarIcon />
                <span>Calendar</span>
              </CommandItem>
              <CommandItem>
                <SmileIcon />
                <span>Search Emoji</span>
              </CommandItem>
              <CommandItem disabled>
                <CalculatorIcon />
                <span>Calculator</span>
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <SettingsGroup />
          </CommandList>
        </Command>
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
      <Example name="Scrollable">
        <Command className="max-w-sm border">
          <CommandInput placeholder="Type a command or search..." />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            {scrollableGroups.map(({ heading, items }, index) => (
              <Fragment key={heading}>
                {index > 0 && <CommandSeparator />}
                <CommandGroup heading={heading}>
                  {items.map((item) => (
                    <CommandItem key={item}>{item}</CommandItem>
                  ))}
                </CommandGroup>
              </Fragment>
            ))}
          </CommandList>
        </Command>
      </Example>
      <Example name="Dialog">
        <DialogCommand />
      </Example>
    </ComponentPage>
  );
}
