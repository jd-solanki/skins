import { UserIcon } from "lucide-react";

import { ComponentPage, Example } from "@/components/example";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { DropdownMenuAvatar } from "@/examples/dropdown-menu/avatar";
import { DropdownMenuBasic } from "@/examples/dropdown-menu/basic";
import { DropdownMenuCheckboxes } from "@/examples/dropdown-menu/checkboxes";
import { DropdownMenuCheckboxesIcons } from "@/examples/dropdown-menu/checkboxes-icons";
import { DropdownMenuComplex } from "@/examples/dropdown-menu/complex";
import { DropdownMenuDemo } from "@/examples/dropdown-menu/demo";
import { DropdownMenuDestructive } from "@/examples/dropdown-menu/destructive";
import { DropdownMenuIcons } from "@/examples/dropdown-menu/icons";
import { DropdownMenuRadioGroupDemo } from "@/examples/dropdown-menu/radio-group";
import { DropdownMenuRadioIcons } from "@/examples/dropdown-menu/radio-icons";
import { DropdownMenuShortcuts } from "@/examples/dropdown-menu/shortcuts";
import { DropdownMenuSubmenu } from "@/examples/dropdown-menu/submenu";

export default function DropdownMenuPage() {
  return (
    <ComponentPage slug="dropdown-menu">
      <Example name="Demo" docs="dropdown-menu-demo">
        <DropdownMenuDemo />
      </Example>
      <Example name="Basic" docs="dropdown-menu-basic">
        <DropdownMenuBasic />
      </Example>
      <Example name="Submenu" docs="dropdown-menu-submenu">
        <DropdownMenuSubmenu />
      </Example>
      <Example name="Shortcuts" docs="dropdown-menu-shortcuts">
        <DropdownMenuShortcuts />
      </Example>
      <Example name="Icons" docs="dropdown-menu-icons">
        <DropdownMenuIcons />
      </Example>
      <Example name="Checkboxes" docs="dropdown-menu-checkboxes">
        <DropdownMenuCheckboxes />
      </Example>
      <Example name="Checkboxes Icons" docs="dropdown-menu-checkboxes-icons">
        <DropdownMenuCheckboxesIcons />
      </Example>
      <Example name="Radio Group" docs="dropdown-menu-radio-group">
        <DropdownMenuRadioGroupDemo />
      </Example>
      <Example name="Radio Icons" docs="dropdown-menu-radio-icons">
        <DropdownMenuRadioIcons />
      </Example>
      <Example name="Destructive" docs="dropdown-menu-destructive">
        <DropdownMenuDestructive />
      </Example>
      <Example name="Avatar" docs="dropdown-menu-avatar">
        <div className="flex justify-center">
          <DropdownMenuAvatar />
        </div>
      </Example>
      <Example name="Complex" docs="dropdown-menu-complex">
        <DropdownMenuComplex />
      </Example>
      <Example name="Long Text">
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="outline" />}>Open</DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>
              <UserIcon />
              Invite people to the workspace
            </DropdownMenuItem>
            <DropdownMenuItem>Copy the link</DropdownMenuItem>
            <DropdownMenuCheckboxItem checked>Notify all members</DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem>Notify all owners</DropdownMenuCheckboxItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </Example>
    </ComponentPage>
  );
}
