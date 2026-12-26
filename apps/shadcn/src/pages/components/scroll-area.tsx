import { ComponentPage, Example } from "@/components/example";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

const tags = Array.from({ length: 20 }, (_, index) => `v1.2.0-beta.${20 - index}`);
const cover =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 3 4'%3E%3Crect width='3' height='4' fill='%23888'/%3E%3C/svg%3E";
const artists = ["Ornella Binni", "Tom Byrom", "Vladimir Malyavko"];
const oneDirectionOnly = "Nuxt UI's ScrollArea scrolls along its `orientation` only.";

export default function ScrollAreaPage() {
  return (
    <ComponentPage slug="scroll-area">
      <Example name="Default">
        <ScrollArea className="h-72 w-48 rounded-md border">
          <div className="p-4">
            <h4 className="mb-4 text-sm leading-none font-medium">Tags</h4>
            {tags.map((tag) => (
              <div key={tag}>
                <div className="text-sm">{tag}</div>
                <Separator className="my-2" />
              </div>
            ))}
          </div>
        </ScrollArea>
      </Example>
      <Example name="Horizontal">
        <ScrollArea className="w-96 rounded-md border whitespace-nowrap">
          <div className="flex w-max gap-4 p-4">
            {artists.map((artist) => (
              <figure key={artist} className="shrink-0">
                <img src={cover} alt="" className="h-52 w-39 rounded-md object-cover" />
                <figcaption className="pt-2 text-xs text-muted-foreground">{artist}</figcaption>
              </figure>
            ))}
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </Example>
      <Example name="Nothing To Scroll">
        <ScrollArea className="h-32 w-48 rounded-md border">
          <div className="p-4 text-sm">v1.2.0-beta.1</div>
        </ScrollArea>
      </Example>
      <Example name="Both Directions" noCounterpart={oneDirectionOnly}>
        <ScrollArea className="h-32 w-48 rounded-md border whitespace-nowrap">
          <div className="w-max p-4 text-sm">
            {tags.map((tag) => (
              <div key={tag}>{tag}, released with every known issue closed</div>
            ))}
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </Example>
    </ComponentPage>
  );
}
