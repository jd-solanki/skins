import { catalog, notCompared, shadcnOnly } from "@skins/catalog";
import { Link } from "react-router";

export function HomePage() {
  return (
    <div className="flex max-w-3xl flex-col gap-10">
      <header>
        <h1 className="text-2xl font-semibold">Reference app</h1>
        <p className="text-sm text-muted-foreground">
          The real shadcn/ui components. The skinned app shows the same examples in Nuxt UI.
        </p>
      </header>
      <section>
        <h2 className="mb-4 font-medium">Component pages</h2>
        <ul className="columns-3 text-sm">
          {catalog.map(({ slug, shadcn }) => (
            <li key={slug}>
              <Link to={`/components/${slug}`}>{shadcn}</Link>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="mb-4 font-medium">In both libraries, not compared yet</h2>
        <p className="text-sm text-muted-foreground">
          {notCompared.map(({ shadcn }) => shadcn).join(", ")}
        </p>
      </section>
      <section>
        <h2 className="mb-4 font-medium">Without a counterpart in Nuxt UI</h2>
        <ul className="flex flex-col gap-1 text-sm">
          {shadcnOnly.map(({ name, reason }) => (
            <li key={name}>
              {name}: <span className="text-muted-foreground">{reason}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
