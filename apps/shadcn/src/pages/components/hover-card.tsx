import { ComponentPage, Example } from "@/components/example";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";

const sides = ["left", "top", "bottom", "right"] as const;
const alignments = ["start", "center", "end"] as const;

export default function HoverCardPage() {
  return (
    <ComponentPage slug="hover-card">
      <Example name="Demo" docs="hover-card-demo">
        <div className="flex justify-center">
          <HoverCard>
            <HoverCardTrigger delay={10} closeDelay={100} render={<Button variant="link" />}>
              Hover Here
            </HoverCardTrigger>
            <HoverCardContent className="flex w-64 flex-col gap-0.5">
              <div className="font-semibold">@nextjs</div>
              <div>The React Framework – created and maintained by @vercel.</div>
              <div className="mt-1 text-xs text-muted-foreground">Joined December 2021</div>
            </HoverCardContent>
          </HoverCard>
        </div>
      </Example>
      <Example name="Sides" docs="hover-card-sides">
        <div className="flex flex-wrap justify-center gap-2 py-32">
          {sides.map((side) => (
            <HoverCard key={side}>
              <HoverCardTrigger
                delay={100}
                closeDelay={100}
                render={<Button variant="outline" className="capitalize" />}
              >
                {side}
              </HoverCardTrigger>
              <HoverCardContent side={side}>
                <div className="flex flex-col gap-1">
                  <h4 className="font-medium">Hover Card</h4>
                  <p>{`This hover card appears on the ${side} side of the trigger.`}</p>
                </div>
              </HoverCardContent>
            </HoverCard>
          ))}
        </div>
      </Example>
      <Example name="Alignments">
        <div className="flex justify-center gap-6">
          {alignments.map((align) => (
            <HoverCard key={align}>
              <HoverCardTrigger delay={10} render={<Button variant="outline" />}>
                {align}
              </HoverCardTrigger>
              <HoverCardContent align={align} className="w-40">
                {`Aligned to ${align}`}
              </HoverCardContent>
            </HoverCard>
          ))}
        </div>
      </Example>
      <Example name="With Avatar">
        <div className="flex justify-center">
          <HoverCard>
            <HoverCardTrigger delay={10} render={<Button variant="link" />}>
              Ada Lovelace
            </HoverCardTrigger>
            <HoverCardContent>
              <div className="flex gap-3">
                <Avatar>
                  <AvatarFallback>AL</AvatarFallback>
                </Avatar>
                <div className="flex flex-col gap-1">
                  <h4 className="font-medium">Ada Lovelace</h4>
                  <p className="text-muted-foreground">Wrote the first published program.</p>
                </div>
              </div>
            </HoverCardContent>
          </HoverCard>
        </div>
      </Example>
    </ComponentPage>
  );
}
