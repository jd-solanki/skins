import type { CSSProperties, ReactNode } from "react";
import { useLocation } from "react-router";

import { AppHeader } from "@/components/app-header";
import { AppSidebar } from "@/components/app-sidebar";
import { useIsolatedExample } from "@/components/example";
import { SidebarProvider } from "@/components/ui/sidebar";

export function AppShell({ children }: { children: ReactNode }) {
  const isolated = useIsolatedExample() !== null;
  const { pathname } = useLocation();

  // A block is a whole page of its own.
  if (/^\/blocks\/./.test(pathname)) return children;
  if (isolated) return <main className="p-10">{children}</main>;

  return (
    <SidebarProvider
      className="flex-col"
      style={{ "--header-height": "calc(var(--spacing) * 16)" } as CSSProperties}
    >
      <AppHeader />
      <div className="flex flex-1">
        <AppSidebar />
        <main className="min-w-0 flex-1 p-6 md:p-10">{children}</main>
      </div>
    </SidebarProvider>
  );
}
