import {
  ChevronRightIcon,
  FolderIcon,
  LifeBuoyIcon,
  type LucideIcon,
  MapIcon,
  PieChartIcon,
  SendIcon,
} from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

import { ComponentPage, Example } from "@/components/example";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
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
import { SidebarDemo } from "@/examples/sidebar/demo";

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

function Menu({ items }: { items: Item[] }) {
  return (
    <SidebarMenu>
      {items.map(({ label, icon: Icon, href, active, disabled, badge }) => (
        <SidebarMenuItem key={label}>
          <SidebarMenuButton
            isActive={active}
            disabled={disabled}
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

function Group({ label, ...props }: { label: string; items: Item[] }) {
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
      <Example name="Demo" docs="sidebar-demo">
        <SidebarDemo />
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
      {/* The link opens a page and the button beside it the submenu, as in the block sidebar-08. */}
      <Example name="Submenu">
        <Frame>
          <Sidebar collapsible="none">
            <SidebarContent>
              <SidebarGroup>
                <SidebarMenu>
                  {[
                    { label: "Playground", icon: FolderIcon, children: ["History", "Starred"] },
                    { label: "Models", icon: PieChartIcon, children: ["Genesis"] },
                  ].map(({ label, icon: Icon, children }, index) => (
                    <Collapsible key={label} defaultOpen={index === 0} render={<SidebarMenuItem />}>
                      <SidebarMenuButton render={<a href="/components/badge" />}>
                        <Icon />
                        <span>{label}</span>
                      </SidebarMenuButton>
                      <CollapsibleTrigger
                        render={<SidebarMenuAction className="aria-expanded:rotate-90" />}
                      >
                        <ChevronRightIcon />
                        <span className="sr-only">Toggle {label}</span>
                      </CollapsibleTrigger>
                      <CollapsibleContent>
                        <SidebarMenuSub>
                          {children.map((child) => (
                            <SidebarMenuSubItem key={child}>
                              <SidebarMenuSubButton
                                href="/components/card"
                                isActive={child === "History"}
                              >
                                <span>{child}</span>
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                          ))}
                        </SidebarMenuSub>
                      </CollapsibleContent>
                    </Collapsible>
                  ))}
                </SidebarMenu>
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
          <Sidebar variant="floating" collapsible="icon" className="h-full">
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
