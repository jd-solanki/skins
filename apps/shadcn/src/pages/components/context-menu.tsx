import { ClipboardPasteIcon, CopyIcon, ScissorsIcon, TrashIcon } from "lucide-react";
import { useState } from "react";

import { ComponentPage, Example } from "@/components/example";
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";

const triggerClass =
  "flex aspect-video w-full max-w-xs items-center justify-center rounded-xl border border-dashed text-sm";

export default function ContextMenuPage() {
  const [bookmarks, setBookmarks] = useState(true);
  const [urls, setUrls] = useState(false);
  const [person, setPerson] = useState("pedro");

  return (
    <ComponentPage slug="context-menu">
      <Example name="Default">
        <ContextMenu>
          <ContextMenuTrigger className={triggerClass}>Right click here</ContextMenuTrigger>
          <ContextMenuContent>
            <ContextMenuItem>Back</ContextMenuItem>
            <ContextMenuItem disabled>Forward</ContextMenuItem>
            <ContextMenuItem>Reload</ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      </Example>
      <Example name="Icons">
        <ContextMenu>
          <ContextMenuTrigger className={triggerClass}>Right click here</ContextMenuTrigger>
          <ContextMenuContent>
            <ContextMenuItem>
              <CopyIcon />
              Copy
            </ContextMenuItem>
            <ContextMenuItem>
              <ScissorsIcon />
              Cut
            </ContextMenuItem>
            <ContextMenuItem disabled>
              <ClipboardPasteIcon />
              Paste
            </ContextMenuItem>
            <ContextMenuSeparator />
            <ContextMenuItem variant="destructive">
              <TrashIcon />
              Delete
            </ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      </Example>
      <Example name="Shortcuts">
        <ContextMenu>
          <ContextMenuTrigger className={triggerClass}>Right click here</ContextMenuTrigger>
          <ContextMenuContent>
            <ContextMenuItem>
              Back
              <ContextMenuShortcut>⌘[</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem disabled>
              Forward
              <ContextMenuShortcut>⌘]</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem>
              Reload
              <ContextMenuShortcut>⌘R</ContextMenuShortcut>
            </ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      </Example>
      <Example name="Checkboxes">
        <ContextMenu>
          <ContextMenuTrigger className={triggerClass}>Right click here</ContextMenuTrigger>
          <ContextMenuContent>
            <ContextMenuGroup>
              <ContextMenuLabel>View</ContextMenuLabel>
              <ContextMenuCheckboxItem checked={bookmarks} onCheckedChange={setBookmarks}>
                Show Bookmarks Bar
              </ContextMenuCheckboxItem>
              <ContextMenuCheckboxItem checked={urls} onCheckedChange={setUrls}>
                Show Full URLs
              </ContextMenuCheckboxItem>
              <ContextMenuCheckboxItem checked disabled>
                Show Developer Tools
              </ContextMenuCheckboxItem>
            </ContextMenuGroup>
          </ContextMenuContent>
        </ContextMenu>
      </Example>
      <Example name="Submenu">
        <ContextMenu>
          <ContextMenuTrigger className={triggerClass}>Right click here</ContextMenuTrigger>
          <ContextMenuContent>
            <ContextMenuItem>
              Copy
              <ContextMenuShortcut>⌘C</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuSub>
              <ContextMenuSubTrigger>More Tools</ContextMenuSubTrigger>
              <ContextMenuSubContent>
                <ContextMenuItem>Save Page...</ContextMenuItem>
                <ContextMenuItem>Create Shortcut...</ContextMenuItem>
                <ContextMenuSeparator />
                <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
              </ContextMenuSubContent>
            </ContextMenuSub>
            <ContextMenuItem>Reload</ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      </Example>
      <Example
        name="Radio Group"
        noCounterpart="Nuxt UI's menu has no radio item. Checkbox items with one checked stand in for it."
      >
        <ContextMenu>
          <ContextMenuTrigger className={triggerClass}>Right click here</ContextMenuTrigger>
          <ContextMenuContent>
            <ContextMenuRadioGroup value={person} onValueChange={setPerson}>
              <ContextMenuLabel>People</ContextMenuLabel>
              <ContextMenuRadioItem value="pedro">Pedro Duarte</ContextMenuRadioItem>
              <ContextMenuRadioItem value="colm">Colm Tuite</ContextMenuRadioItem>
            </ContextMenuRadioGroup>
          </ContextMenuContent>
        </ContextMenu>
      </Example>
      <Example
        name="Side"
        noCounterpart="Nuxt UI's context menu has no side option: it opens to the right of the pointer, or to the left when there is no room."
      >
        <ContextMenu>
          <ContextMenuTrigger className={triggerClass}>Right click (top)</ContextMenuTrigger>
          <ContextMenuContent side="top">
            <ContextMenuItem>Back</ContextMenuItem>
            <ContextMenuItem>Forward</ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      </Example>
    </ComponentPage>
  );
}
