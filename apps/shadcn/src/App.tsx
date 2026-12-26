import { type ComponentType, lazy, Suspense } from "react";
import { Route, Routes } from "react-router";

import { AppShell } from "@/components/app-shell";
import { HomePage } from "@/pages/home";

const componentPages = Object.entries(
  import.meta.glob<{ default: ComponentType }>("./pages/components/*.tsx"),
).map(([path, load]) => ({
  slug: path.replace("./pages/components/", "").replace(".tsx", ""),
  Page: lazy(load),
}));

export function App() {
  return (
    <AppShell>
      <Suspense>
        <Routes>
          <Route path="/" element={<HomePage />} />
          {componentPages.map(({ slug, Page }) => (
            <Route key={slug} path={`/components/${slug}`} element={<Page />} />
          ))}
        </Routes>
      </Suspense>
    </AppShell>
  );
}
