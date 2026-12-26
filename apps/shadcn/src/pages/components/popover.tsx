import { ComponentPage, Example } from "@/components/example";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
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

export default function PopoverPage() {
  return (
    <ComponentPage slug="popover">
      <Example name="Demo" docs="popover-demo">
        <div className="flex justify-center">
          <Popover>
            <PopoverTrigger render={<Button variant="outline" />}>Open popover</PopoverTrigger>
            <PopoverContent className="w-80">
              <div className="grid gap-4">
                <div className="space-y-2">
                  <h4 className="leading-none font-medium">Dimensions</h4>
                  <p className="text-sm text-muted-foreground">Set the dimensions for the layer.</p>
                </div>
                <div className="grid gap-2">
                  <div className="grid grid-cols-3 items-center gap-4">
                    <Label htmlFor="width">Width</Label>
                    <Input id="width" defaultValue="100%" className="col-span-2 h-8" />
                  </div>
                  <div className="grid grid-cols-3 items-center gap-4">
                    <Label htmlFor="maxWidth">Max. width</Label>
                    <Input id="maxWidth" defaultValue="300px" className="col-span-2 h-8" />
                  </div>
                  <div className="grid grid-cols-3 items-center gap-4">
                    <Label htmlFor="height">Height</Label>
                    <Input id="height" defaultValue="25px" className="col-span-2 h-8" />
                  </div>
                  <div className="grid grid-cols-3 items-center gap-4">
                    <Label htmlFor="maxHeight">Max. height</Label>
                    <Input id="maxHeight" defaultValue="none" className="col-span-2 h-8" />
                  </div>
                </div>
              </div>
            </PopoverContent>
          </Popover>
        </div>{" "}
      </Example>
      <Example name="Basic" docs="popover-basic">
        <Popover>
          <PopoverTrigger render={<Button variant="outline" className="w-fit" />}>
            Open Popover
          </PopoverTrigger>
          <PopoverContent align="start">
            <PopoverHeader>
              <PopoverTitle>Dimensions</PopoverTitle>
              <PopoverDescription>Set the dimensions for the layer.</PopoverDescription>
            </PopoverHeader>
          </PopoverContent>
        </Popover>
      </Example>
      <Example name="Align" docs="popover-alignments">
        <div className="flex gap-6">
          <Popover>
            <PopoverTrigger render={<Button variant="outline" size="sm" />}>Start</PopoverTrigger>
            <PopoverContent align="start" className="w-40">
              Aligned to start
            </PopoverContent>
          </Popover>
          <Popover>
            <PopoverTrigger render={<Button variant="outline" size="sm" />}>Center</PopoverTrigger>
            <PopoverContent align="center" className="w-40">
              Aligned to center
            </PopoverContent>
          </Popover>
          <Popover>
            <PopoverTrigger render={<Button variant="outline" size="sm" />}>End</PopoverTrigger>
            <PopoverContent align="end" className="w-40">
              Aligned to end
            </PopoverContent>
          </Popover>
        </div>
      </Example>
      <Example name="With Form" docs="popover-form">
        <Popover>
          <PopoverTrigger render={<Button variant="outline" />}>Open Popover</PopoverTrigger>
          <PopoverContent className="w-64" align="start">
            <PopoverHeader>
              <PopoverTitle>Dimensions</PopoverTitle>
              <PopoverDescription>Set the dimensions for the layer.</PopoverDescription>
            </PopoverHeader>
            <FieldGroup className="gap-4">
              <Field orientation="horizontal">
                <FieldLabel htmlFor="width" className="w-1/2">
                  Width
                </FieldLabel>
                <Input id="width" defaultValue="100%" />
              </Field>
              <Field orientation="horizontal">
                <FieldLabel htmlFor="height" className="w-1/2">
                  Height
                </FieldLabel>
                <Input id="height" defaultValue="25px" />
              </Field>
            </FieldGroup>
          </PopoverContent>
        </Popover>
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
