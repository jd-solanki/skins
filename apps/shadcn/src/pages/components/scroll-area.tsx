import * as React from "react";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { ComponentPage, Example } from "@/components/example";

const oneDirectionOnly = "Nuxt UI's ScrollArea scrolls along its `orientation` only.";

const tags = Array.from({ length: 50 }).map((_, i, a) => `v1.2.0-beta.${a.length - i}`);

function ScrollAreaDemo() {
  return (
    <ScrollArea className="h-72 w-48 rounded-md border">
      <div className="p-4">
        <h4 className="mb-4 text-sm leading-none font-medium">Tags</h4>
        {tags.map((tag) => (
          <React.Fragment key={tag}>
            <div className="text-sm">{tag}</div>
            <Separator className="my-2" />
          </React.Fragment>
        ))}
      </div>
    </ScrollArea>
  );
}

interface Artwork {
  artist: string;
  art: string;
}

const works: Artwork[] = [
  {
    artist: "Ornella Binni",
    art: "https://images.unsplash.com/photo-1465869185982-5a1a7522cbcb?auto=format&fit=crop&w=300&q=80",
  },
  {
    artist: "Tom Byrom",
    art: "https://images.unsplash.com/photo-1548516173-3cabfa4607e9?auto=format&fit=crop&w=300&q=80",
  },
  {
    artist: "Vladimir Malyavko",
    art: "https://images.unsplash.com/photo-1494337480532-3725c85fd2ab?auto=format&fit=crop&w=300&q=80",
  },
];

function ScrollAreaHorizontalDemo() {
  return (
    <ScrollArea className="w-96 rounded-md border whitespace-nowrap">
      <div className="flex w-max space-x-4 p-4">
        {works.map((artwork) => (
          <figure key={artwork.artist} className="shrink-0">
            <div className="overflow-hidden rounded-md">
              <img
                src={artwork.art}
                alt={`Photo by ${artwork.artist}`}
                className="aspect-[3/4] h-fit w-fit object-cover"
                width={300}
                height={400}
              />
            </div>
            <figcaption className="pt-2 text-xs text-muted-foreground">
              Photo by <span className="font-semibold text-foreground">{artwork.artist}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  );
}

export default function ScrollAreaPage() {
  return (
    <ComponentPage slug="scroll-area">
      <Example name="Demo" docs="scroll-area-demo">
        <ScrollAreaDemo />
      </Example>
      <Example name="Horizontal Demo" docs="scroll-area-horizontal-demo">
        <ScrollAreaHorizontalDemo />
      </Example>
      <Example name="Nothing To Scroll">
        <ScrollArea className="h-32 w-48 rounded-md border">
          <div className="p-4 text-sm">v1.2.0-beta.1</div>
        </ScrollArea>
      </Example>
      <Example name="Both Directions" noCounterpart={oneDirectionOnly}>
        <ScrollArea className="h-32 w-48 rounded-md border whitespace-nowrap">
          <div className="w-max p-4 text-sm">
            {tags.slice(0, 20).map((tag) => (
              <div key={tag}>{tag}, released with every known issue closed</div>
            ))}
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </Example>
    </ComponentPage>
  );
}
