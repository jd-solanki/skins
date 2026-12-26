import { catalog } from "@skins/catalog";
import type { ReactNode } from "react";
import { NavLink } from "react-router";

import { useIsolatedExample } from "@/components/example";
import { useTheme } from "@/components/theme-provider";

export function AppShell({ children }: { children: ReactNode }) {
  const isolated = useIsolatedExample() !== null;
  const { theme, setTheme } = useTheme();

  if (isolated) return <main className="p-10">{children}</main>;

  return (
    <div className="flex min-h-svh">
      <nav className="sticky top-0 flex h-svh w-56 shrink-0 flex-col gap-1 overflow-y-auto border-r p-4 text-sm">
        <NavLink to="/" className="mb-3 font-medium">
          Reference app
          <span className="block text-xs font-normal text-muted-foreground">shadcn/ui, Rhea</span>
        </NavLink>
        {catalog.map(({ slug, shadcn }) => (
          <NavLink
            key={slug}
            to={`/components/${slug}`}
            className={({ isActive }) =>
              isActive ? "font-medium" : "text-muted-foreground hover:text-foreground"
            }
          >
            {shadcn}
          </NavLink>
        ))}
      </nav>
      <main className="min-w-0 flex-1 p-10">
        <button
          type="button"
          className="absolute top-4 right-6 text-xs text-muted-foreground"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          Toggle dark mode
        </button>
        {children}
      </main>
    </div>
  );
}
