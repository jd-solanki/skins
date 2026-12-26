import {
  ChevronDownIcon,
  ChevronsUpDownIcon,
  ChevronUpIcon,
  FolderIcon,
  GalleryVerticalEndIcon,
  LifeBuoyIcon,
  type LucideIcon,
  MapIcon,
  MoreHorizontalIcon,
  PieChartIcon,
  SendIcon,
} from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

import { ComponentPage, Example } from "@/components/example";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
} from "@/components/ui/sidebar";

interface Item {
  label: string;
  icon?: LucideIcon;
  href?: string;
  active?: boolean;
  disabled?: boolean;
  badge?: string;
}

const projects: Item[] = [
  { label: "Design Engineering", icon: FolderIcon, href: "/components/card", active: true },
  { label: "Sales & Marketing", icon: PieChartIcon, href: "/components/chart" },
  { label: "Travel", icon: MapIcon, href: "/components/badge" },
];

const help: Item[] = [
  { label: "Support", icon: LifeBuoyIcon },
  { label: "Feedback", icon: SendIcon, disabled: true },
];

const inbox: Item[] = [
  { label: "Inbox", icon: SendIcon, href: "/components/card", active: true, badge: "24" },
  { label: "Support", icon: LifeBuoyIcon, href: "/components/badge", badge: "3" },
];

/** `contain-layout` holds the fixed sidebar inside its example. */
function Frame(props: ComponentProps<typeof SidebarProvider>) {
  return <SidebarProvider className="h-96 min-h-0 overflow-hidden contain-layout" {...props} />;
}

function Menu({ items, tooltip }: { items: Item[]; tooltip?: boolean }) {
  return (
    <SidebarMenu>
      {items.map(({ label, icon: Icon, href, active, disabled, badge }) => (
        <SidebarMenuItem key={label}>
          <SidebarMenuButton
            isActive={active}
            disabled={disabled}
            tooltip={tooltip ? label : undefined}
            render={href ? <a href={href} /> : undefined}
          >
            {Icon && <Icon />}
            <span>{label}</span>
          </SidebarMenuButton>
          {badge && <SidebarMenuBadge>{badge}</SidebarMenuBadge>}
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}

function Group({ label, ...props }: { label: string; items: Item[]; tooltip?: boolean }) {
  return (
    <SidebarGroup>
      <SidebarGroupLabel>{label}</SidebarGroupLabel>
      <SidebarGroupContent>
        <Menu {...props} />
      </SidebarGroupContent>
    </SidebarGroup>
  );
}

function Inset({ children }: { children?: ReactNode }) {
  return (
    <SidebarInset>
      <header className="flex h-12 items-center px-4">{children}</header>
    </SidebarInset>
  );
}

export default function SidebarPage() {
  return (
    <ComponentPage slug="sidebar">
      <Example name="Default">
        <Frame>
          <Sidebar className="h-full">
            <SidebarHeader>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton>
                    <GalleryVerticalEndIcon />
                    <span>Acme Inc</span>
                    <ChevronsUpDownIcon className="ml-auto" />
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarHeader>
            <SidebarContent>
              <Group label="Projects" items={projects} />
            </SidebarContent>
            <SidebarFooter>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton>
                    <span>Username</span>
                    <ChevronUpIcon className="ml-auto" />
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarFooter>
          </Sidebar>
          <Inset>
            <SidebarTrigger />
          </Inset>
        </Frame>
      </Example>
      <Example name="Groups">
        <Frame>
          <Sidebar collapsible="none">
            <SidebarContent>
              <Group label="Projects" items={projects} />
              <Group label="Help" items={help} />
            </SidebarContent>
          </Sidebar>
        </Frame>
      </Example>
      <Example name="Separator">
        <Frame>
          <Sidebar collapsible="none">
            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupContent>
                  <Menu items={projects} />
                </SidebarGroupContent>
              </SidebarGroup>
              <SidebarSeparator />
              <SidebarGroup>
                <SidebarGroupContent>
                  <Menu items={help} />
                </SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
        </Frame>
      </Example>
      <Example name="Submenu">
        <Frame>
          <Sidebar collapsible="none">
            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupContent>
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <Collapsible defaultOpen>
                        <CollapsibleTrigger render={<SidebarMenuButton />}>
                          <FolderIcon />
                          <span>Playground</span>
                          <ChevronDownIcon className="ml-auto group-data-panel-open/menu-button:rotate-180" />
                        </CollapsibleTrigger>
                        <CollapsibleContent>
                          <SidebarMenuSub>
                            <SidebarMenuSubItem>
                              <SidebarMenuSubButton href="/components/card" isActive>
                                <span>History</span>
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                            <SidebarMenuSubItem>
                              <SidebarMenuSubButton href="/components/badge">
                                <span>Starred</span>
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                          </SidebarMenuSub>
                        </CollapsibleContent>
                      </Collapsible>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <Collapsible>
                        <CollapsibleTrigger render={<SidebarMenuButton />}>
                          <PieChartIcon />
                          <span>Models</span>
                          <ChevronDownIcon className="ml-auto group-data-panel-open/menu-button:rotate-180" />
                        </CollapsibleTrigger>
                        <CollapsibleContent>
                          <SidebarMenuSub>
                            <SidebarMenuSubItem>
                              <SidebarMenuSubButton href="/components/button">
                                <span>Genesis</span>
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                          </SidebarMenuSub>
                        </CollapsibleContent>
                      </Collapsible>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
        </Frame>
      </Example>
      <Example name="Badge">
        <Frame>
          <Sidebar collapsible="none">
            <SidebarContent>
              <Group label="Mail" items={inbox} />
            </SidebarContent>
          </Sidebar>
        </Frame>
      </Example>
      <Example name="Floating">
        <Frame>
          <Sidebar variant="floating" className="h-full">
            <SidebarContent>
              <Group label="Projects" items={projects} />
            </SidebarContent>
            <SidebarRail />
          </Sidebar>
          <Inset />
        </Frame>
      </Example>
      <Example name="Inset">
        <Frame>
          <Sidebar variant="inset" className="h-full">
            <SidebarContent>
              <Group label="Projects" items={projects} />
            </SidebarContent>
          </Sidebar>
          <Inset />
        </Frame>
      </Example>
      <Example name="Icon">
        <Frame defaultOpen={false}>
          <Sidebar collapsible="icon" className="h-full">
            <SidebarContent>
              <Group label="Projects" items={projects} tooltip />
              <Group label="Help" items={help} tooltip />
            </SidebarContent>
            <SidebarRail />
          </Sidebar>
          <Inset>
            <SidebarTrigger />
          </Inset>
        </Frame>
      </Example>
      <Example name="Right">
        <Frame>
          <Inset />
          <Sidebar side="right" className="h-full">
            <SidebarContent>
              <Group label="Projects" items={projects} />
            </SidebarContent>
            <SidebarRail />
          </Sidebar>
        </Frame>
      </Example>
      <Example
        name="Menu Action"
        noCounterpart="Nuxt UI's NavigationMenu has no action beside an item. Its trailing slot sits inside the link, where a second button is not valid HTML."
      >
        <Frame>
          <Sidebar collapsible="none">
            <SidebarContent>
              <SidebarGroup>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton>
                      <FolderIcon />
                      <span>Design Engineering</span>
                    </SidebarMenuButton>
                    <SidebarMenuAction aria-label="More">
                      <MoreHorizontalIcon />
                    </SidebarMenuAction>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
        </Frame>
      </Example>
      <Example
        name="Size"
        noCounterpart="Nuxt UI's NavigationMenu has one size and no outline variant."
      >
        <Frame>
          <Sidebar collapsible="none">
            <SidebarContent>
              <SidebarGroup>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton size="sm">Small</SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton size="lg">Large</SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton variant="outline">Outline</SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
        </Frame>
      </Example>
    </ComponentPage>
  );
}
