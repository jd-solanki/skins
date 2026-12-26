import { findEntry, type Slug } from "@skins/catalog";
import type { ReactNode } from "react";
import { useSearchParams } from "react-router";

/** The parity tool opens one example at a time with `?example=<name>`. */
export function useIsolatedExample() {
  const [searchParams] = useSearchParams();
  return searchParams.get("example");
}

export function ComponentPage({ slug, children }: { slug: Slug; children: ReactNode }) {
  const isolated = useIsolatedExample() !== null;
  if (isolated) return children;

  const { shadcn, nuxt } = findEntry(slug);
  return (
    <div className="flex max-w-3xl flex-col gap-10">
      <header>
        <h1 className="text-2xl font-semibold">{shadcn}</h1>
        <p className="text-sm text-muted-foreground">Nuxt UI: {nuxt.join(", ")}</p>
      </header>
      {children}
    </div>
  );
}

interface ExampleProps {
  name: string;
  /** Why the other library cannot show this example. Set it in both apps. */
  noCounterpart?: string;
  children?: ReactNode;
}

export function Example({ name, noCounterpart, children }: ExampleProps) {
  const isolated = useIsolatedExample();
  if (isolated !== null && isolated !== name) return null;

  const content = (
    <div data-example={name} data-no-counterpart={noCounterpart}>
      {children}
    </div>
  );
  if (isolated !== null) return content;

  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-sm font-medium">{name}</h2>
      {noCounterpart && (
        <p className="text-sm text-muted-foreground">No counterpart: {noCounterpart}</p>
      )}
      {content}
    </section>
  );
}
