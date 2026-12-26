import { BookOpenIcon, CircleAlertIcon, CircleCheckIcon, HouseIcon } from "lucide-react";

import { ComponentPage, Example } from "@/components/example";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { NavigationMenuDemo } from "@/examples/navigation-menu/demo";

export default function NavigationMenuPage() {
  return (
    <ComponentPage slug="navigation-menu">
      <Example name="Demo" docs="navigation-menu-demo">
        <NavigationMenuDemo />
      </Example>
      {/* `data-active="true"`: the component styles that value, but its `active` prop sets "". */}
      <Example name="Active">
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuLink
                href="/components/card"
                data-active="true"
                className={navigationMenuTriggerStyle()}
              >
                Home
              </NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Issues</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[200px]">
                  <li>
                    <NavigationMenuLink href="/components/alert" data-active="true">
                      <CircleAlertIcon />
                      Backlog
                    </NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink href="/components/checkbox">
                      <CircleCheckIcon />
                      Done
                    </NavigationMenuLink>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </Example>
      <Example name="Link Icon">
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuLink href="/components/card" className={navigationMenuTriggerStyle()}>
                <HouseIcon />
                Home
              </NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink
                href="/components/button"
                className={navigationMenuTriggerStyle()}
              >
                <BookOpenIcon />
                Docs
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </Example>
      <Example name="Disabled">
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger disabled>Products</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[200px]">
                  <li>
                    <NavigationMenuLink href="/components/card">Analytics</NavigationMenuLink>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink
                href="/components/button"
                className={navigationMenuTriggerStyle()}
              >
                Docs
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </Example>
      <Example name="Align End">
        <div className="flex justify-end">
          <NavigationMenu align="end">
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[200px]">
                    <li>
                      <NavigationMenuLink href="/components/card">Blog</NavigationMenuLink>
                    </li>
                    <li>
                      <NavigationMenuLink href="/components/badge">Changelog</NavigationMenuLink>
                    </li>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>
      </Example>
    </ComponentPage>
  );
}
