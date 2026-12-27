import { blockCategories, blocks, catalog } from "@skins/catalog";
import { Link, useLocation } from "react-router";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

const componentGroups = [
  {
    label: "Components",
    links: catalog.map(({ slug, shadcn }) => ({ label: shadcn, to: `/components/${slug}` })),
  },
];

const blockGroups = blockCategories.map((category) => ({
  label: category,
  links: blocks
    .filter((block) => block.category === category)
    .map(({ slug }) => ({ label: slug, to: `/blocks#${slug}` })),
}));

export function AppSidebar() {
  const { pathname, hash } = useLocation();
  const groups = pathname.startsWith("/blocks") ? blockGroups : componentGroups;

  return (
    <Sidebar className="top-(--header-height) h-[calc(100svh-var(--header-height))]!">
      <SidebarContent>
        {groups.map(({ label, links }) => (
          <SidebarGroup key={label}>
            <SidebarGroupLabel>{label}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {links.map((link) => (
                  <SidebarMenuItem key={link.to}>
                    <SidebarMenuButton
                      isActive={link.to === pathname + hash}
                      // The router does not scroll to an anchor, the browser does.
                      render={link.to.includes("#") ? <a href={link.to} /> : <Link to={link.to} />}
                    >
                      {link.label}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
    </Sidebar>
  );
}
