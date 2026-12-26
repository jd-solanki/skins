import { blockCategories, blocks } from "@skins/catalog";

export function BlocksPage() {
  return (
    <div className="flex flex-col gap-16">
      <header>
        <h1 className="text-2xl font-semibold">Blocks</h1>
        <p className="text-sm text-muted-foreground">
          The blocks of{" "}
          <a
            className="underline"
            href="https://ui.shadcn.com/blocks"
            target="_blank"
            rel="noreferrer"
          >
            ui.shadcn.com/blocks
          </a>
          , as the shadcn CLI installs them.
        </p>
        <nav className="mt-4 flex gap-4 text-sm">
          {blockCategories.map((category) => (
            <a key={category} href={`#${category}`} className="underline">
              {category}
            </a>
          ))}
        </nav>
      </header>
      {blockCategories.map((category) => (
        <section key={category} id={category} className="flex scroll-mt-20 flex-col gap-10">
          <h2 className="text-lg font-medium">{category}</h2>
          {blocks
            .filter((block) => block.category === category)
            .map(({ slug, description }) => (
              <article key={slug} id={slug} className="flex scroll-mt-20 flex-col gap-3">
                <h3 className="text-sm font-medium">
                  <a href={`/blocks/${slug}`} target="_blank" rel="noreferrer">
                    {slug}
                  </a>{" "}
                  <span className="font-normal text-muted-foreground">{description}</span>
                </h3>
                <iframe
                  src={`/blocks/${slug}`}
                  title={slug}
                  loading="lazy"
                  className="h-[800px] w-full rounded-xl border"
                />
              </article>
            ))}
        </section>
      ))}
    </div>
  );
}
