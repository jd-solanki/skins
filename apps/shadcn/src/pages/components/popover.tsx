import { ComponentPage, Example } from "@/components/example";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";

const sides = ["left", "top", "bottom", "right"] as const;
const alignments = ["start", "center", "end"] as const;

export default function PopoverPage() {
  return (
    <ComponentPage slug="popover">
      <Example name="Default">
        <Popover>
          <PopoverTrigger render={<Button variant="outline" />}>Open</PopoverTrigger>
          <PopoverContent align="start">
            <PopoverHeader>
              <PopoverTitle>Dimensions</PopoverTitle>
              <PopoverDescription>Set the dimensions for the layer.</PopoverDescription>
            </PopoverHeader>
          </PopoverContent>
        </Popover>
      </Example>
      <Example name="Alignments">
        <div className="flex justify-center gap-6">
          {alignments.map((align) => (
            <Popover key={align}>
              <PopoverTrigger render={<Button variant="outline" size="sm" />}>
                {align}
              </PopoverTrigger>
              <PopoverContent align={align} className="w-40">
                {`Aligned to ${align}`}
              </PopoverContent>
            </Popover>
          ))}
        </div>
      </Example>
      <Example name="Sides">
        <div className="flex justify-center gap-2 py-32">
          {sides.map((side) => (
            <Popover key={side}>
              <PopoverTrigger render={<Button variant="outline" />}>{side}</PopoverTrigger>
              <PopoverContent side={side} className="w-40">
                {`On the ${side} side`}
              </PopoverContent>
            </Popover>
          ))}
        </div>
      </Example>
      <Example name="Form">
        <Popover>
          <PopoverTrigger render={<Button variant="outline" />}>Open</PopoverTrigger>
          <PopoverContent className="w-64" align="start">
            <PopoverHeader>
              <PopoverTitle>Dimensions</PopoverTitle>
              <PopoverDescription>Set the dimensions for the layer.</PopoverDescription>
            </PopoverHeader>
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="width">Width</Label>
              <Input id="width" defaultValue="100%" className="col-span-2" />
              <Label htmlFor="height">Height</Label>
              <Input id="height" defaultValue="25px" className="col-span-2" />
            </div>
          </PopoverContent>
        </Popover>
      </Example>
      <Example name="With Actions">
        <Popover>
          <PopoverTrigger render={<Button variant="outline" />}>Delete</PopoverTrigger>
          <PopoverContent align="start">
            <p>The layer and everything on it will be deleted.</p>
            <div className="flex justify-end gap-2">
              <Button variant="outline" size="sm">
                Cancel
              </Button>
              <Button size="sm">Delete</Button>
            </div>
          </PopoverContent>
        </Popover>
      </Example>
      <Example name="Arrow" noCounterpart="shadcn/ui's Popover has no arrow." />
    </ComponentPage>
  );
}
