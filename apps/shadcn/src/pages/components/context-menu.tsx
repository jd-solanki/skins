import { ComponentPage, Example } from "@/components/example";
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuLabel,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";
import { ContextMenuDemo } from "@/examples/context-menu/demo";
import { ContextMenuBasic } from "@/examples/context-menu/basic";
import { ContextMenuSubmenu } from "@/examples/context-menu/submenu";
import { ContextMenuShortcuts } from "@/examples/context-menu/shortcuts";
import { ContextMenuGroups } from "@/examples/context-menu/groups";
import { ContextMenuIcons } from "@/examples/context-menu/icons";
import { ContextMenuCheckboxes } from "@/examples/context-menu/checkboxes";
import { ContextMenuRadio } from "@/examples/context-menu/radio";
import { ContextMenuDestructive } from "@/examples/context-menu/destructive";
import { ContextMenuSides } from "@/examples/context-menu/sides";

export default function ContextMenuPage() {
  return (
    <ComponentPage slug="context-menu">
      <Example name="Demo" docs="context-menu-demo">
        <ContextMenuDemo />
      </Example>
      <Example name="Basic" docs="context-menu-basic">
        <ContextMenuBasic />
      </Example>
      <Example name="Submenu" docs="context-menu-submenu">
        <ContextMenuSubmenu />
      </Example>
      <Example name="Shortcuts" docs="context-menu-shortcuts">
        <ContextMenuShortcuts />
      </Example>
      <Example name="Groups" docs="context-menu-groups">
        <ContextMenuGroups />
      </Example>
      <Example name="Icons" docs="context-menu-icons">
        <ContextMenuIcons />
      </Example>
      <Example name="Checkboxes" docs="context-menu-checkboxes">
        <ContextMenuCheckboxes />
      </Example>
      <Example name="Radio" docs="context-menu-radio">
        <ContextMenuRadio />
      </Example>
      <Example name="Destructive" docs="context-menu-destructive">
        <ContextMenuDestructive />
      </Example>
      <Example name="Sides" docs="context-menu-sides">
        <ContextMenuSides />
      </Example>
      <Example name="Disabled Checkbox">
        <ContextMenu>
          <ContextMenuTrigger className="flex aspect-video w-full max-w-xs items-center justify-center rounded-xl border border-dashed text-sm">
            <span className="hidden pointer-fine:inline-block">Right click here</span>
            <span className="hidden pointer-coarse:inline-block">Long press here</span>
          </ContextMenuTrigger>
          <ContextMenuContent>
            <ContextMenuGroup>
              <ContextMenuLabel>View</ContextMenuLabel>
              <ContextMenuCheckboxItem>Show Full URLs</ContextMenuCheckboxItem>
              <ContextMenuCheckboxItem checked disabled>
                Show Developer Tools
              </ContextMenuCheckboxItem>
            </ContextMenuGroup>
          </ContextMenuContent>
        </ContextMenu>
      </Example>
    </ComponentPage>
  );
}
