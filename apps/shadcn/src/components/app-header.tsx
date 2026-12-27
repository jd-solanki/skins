import { MoonIcon, SunIcon } from "lucide-react";
import { Link, useLocation } from "react-router";

import { useTheme } from "@/components/theme-provider";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { SidebarTrigger } from "@/components/ui/sidebar";

export function AppHeader() {
  const { pathname } = useLocation();
  const { theme, setTheme } = useTheme();
  const isDark = theme === "dark" || document.documentElement.classList.contains("dark");
  const isBlocks = pathname.startsWith("/blocks");

  return (
    <header className="sticky top-0 z-50 flex h-(--header-height) w-full items-center gap-2 border-b bg-background px-4">
      <SidebarTrigger />
      <Link to="/" className="mr-4 font-semibold">
        shadcn/ui
      </Link>
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuLink active={!isBlocks} render={<Link to="/components" />}>
              Components
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink active={isBlocks} render={<Link to="/blocks" />}>
              Blocks
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
      <Button
        variant="ghost"
        size="icon"
        className="ml-auto"
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        onClick={() => setTheme(isDark ? "light" : "dark")}
      >
        {isDark ? <MoonIcon /> : <SunIcon />}
      </Button>
    </header>
  );
}
