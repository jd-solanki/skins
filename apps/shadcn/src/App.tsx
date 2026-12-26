import { type ComponentType, lazy, Suspense } from "react";
import { Route, Routes } from "react-router";

import { AppShell } from "@/components/app-shell";
import { BlocksPage } from "@/pages/blocks";
import { HomePage } from "@/pages/home";

const componentPages = Object.entries(
  import.meta.glob<{ default: ComponentType }>("./pages/components/*.tsx"),
).map(([path, load]) => ({
  slug: path.replace("./pages/components/", "").replace(".tsx", ""),
  Page: lazy(load),
}));

const blockPages = Object.entries(
  import.meta.glob<{ default: ComponentType }>("./blocks/*/page.tsx"),
).map(([path, load]) => ({
  slug: path.replace("./blocks/", "").replace("/page.tsx", ""),
  Page: lazy(load),
}));

export function App() {
  return (
    <AppShell>
      <Suspense>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/components" element={<HomePage />} />
          <Route path="/blocks" element={<BlocksPage />} />
          {componentPages.map(({ slug, Page }) => (
            <Route key={slug} path={`/components/${slug}`} element={<Page />} />
          ))}
          {blockPages.map(({ slug, Page }) => (
            <Route
              key={slug}
              path={`/blocks/${slug}`}
              element={
                <div data-example={slug}>
                  <Page />
                </div>
              }
            />
          ))}
        </Routes>
      </Suspense>
    </AppShell>
  );
}
