import { catalog } from "@skins/catalog";
import type { ReactNode } from "react";
import { NavLink, useLocation } from "react-router";

import { useIsolatedExample } from "@/components/example";
import { useTheme } from "@/components/theme-provider";

export function AppShell({ children }: { children: ReactNode }) {
  const isolated = useIsolatedExample() !== null;
  const { pathname } = useLocation();
  const { theme, setTheme } = useTheme();

  // A block is a whole page of its own.
  if (/^\/blocks\/./.test(pathname)) return children;
  if (isolated) return <main className="p-10">{children}</main>;

  return (
    <div className="min-h-svh">
      <header className="sticky top-0 z-40 flex h-14 items-center gap-6 border-b bg-background px-6 text-sm">
        <NavLink to="/" className="font-medium">
          Reference app <span className="font-normal text-muted-foreground">shadcn/ui, Rhea</span>
        </NavLink>
        <nav className="flex gap-4">
          <ShellLink to="/components">Components</ShellLink>
          <ShellLink to="/blocks">Blocks</ShellLink>
        </nav>
        <button
          type="button"
          className="ml-auto text-muted-foreground hover:text-foreground"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          Toggle dark mode
        </button>
      </header>
      <div className="flex">
        {pathname !== "/blocks" && (
          <nav className="sticky top-14 flex h-[calc(100svh-3.5rem)] w-56 shrink-0 flex-col gap-1 overflow-y-auto border-r p-4 text-sm">
            {catalog.map(({ slug, shadcn }) => (
              <ShellLink key={slug} to={`/components/${slug}`}>
                {shadcn}
              </ShellLink>
            ))}
          </nav>
        )}
        <main className="min-w-0 flex-1 p-10">{children}</main>
      </div>
    </div>
  );
}

function ShellLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        isActive ? "font-medium" : "text-muted-foreground hover:text-foreground"
      }
    >
      {children}
    </NavLink>
  );
}
