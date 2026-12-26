import { ChevronDownIcon, ChevronRightIcon, ChevronsUpDownIcon } from "lucide-react";
import { useState } from "react";

import { ComponentPage, Example } from "@/components/example";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

function OrderDetails() {
  const [open, setOpen] = useState(false);

  return (
    <Collapsible open={open} onOpenChange={setOpen} className="flex w-full max-w-sm flex-col gap-2">
      <div className="flex items-center justify-between gap-4 px-4">
        <h4 className="text-sm font-semibold">Order #4189</h4>
        <CollapsibleTrigger render={<Button variant="ghost" size="icon" />} aria-label="Details">
          <ChevronsUpDownIcon />
        </CollapsibleTrigger>
      </div>
      <div className="flex items-center justify-between rounded-md border px-4 py-2 text-sm">
        <span className="text-muted-foreground">Status</span>
        <span className="font-medium">Shipped</span>
      </div>
      <CollapsibleContent className="flex flex-col gap-2">
        <div className="rounded-md border px-4 py-2 text-sm">
          <p className="font-medium">Shipping address</p>
          <p className="text-muted-foreground">100 Market St, San Francisco</p>
        </div>
        <div className="rounded-md border px-4 py-2 text-sm">
          <p className="font-medium">Items</p>
          <p className="text-muted-foreground">2x Studio Headphones</p>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}

function ProductDetails(props: { defaultOpen?: boolean; disabled?: boolean }) {
  return (
    <Collapsible className="w-full max-w-sm" {...props}>
      <CollapsibleTrigger render={<Button variant="ghost" className="w-full" />}>
        Product details
        <ChevronDownIcon
          data-icon="inline-end"
          className="ml-auto group-data-panel-open/button:rotate-180"
        />
      </CollapsibleTrigger>
      <CollapsibleContent className="flex flex-col items-start gap-2 p-2.5 text-sm">
        <p>This panel can be expanded or collapsed to reveal additional content.</p>
        <Button size="xs">Learn More</Button>
      </CollapsibleContent>
    </Collapsible>
  );
}

export default function CollapsiblePage() {
  return (
    <ComponentPage slug="collapsible">
      <Example name="Default">
        <ProductDetails />
      </Example>
      <Example name="Open By Default">
        <ProductDetails defaultOpen />
      </Example>
      <Example name="Disabled">
        <ProductDetails disabled />
      </Example>
      <Example name="Trigger In A Header">
        <OrderDetails />
      </Example>
      <Example name="Nested">
        <Collapsible className="w-full max-w-64" defaultOpen>
          <CollapsibleTrigger
            render={<Button variant="ghost" size="sm" className="w-full justify-start" />}
          >
            <ChevronRightIcon
              data-icon="inline-start"
              className="group-data-panel-open/button:rotate-90"
            />
            components
          </CollapsibleTrigger>
          <CollapsibleContent className="mt-1 ml-5">
            <Collapsible>
              <CollapsibleTrigger
                render={<Button variant="ghost" size="sm" className="w-full justify-start" />}
              >
                <ChevronRightIcon
                  data-icon="inline-start"
                  className="group-data-panel-open/button:rotate-90"
                />
                ui
              </CollapsibleTrigger>
              <CollapsibleContent className="mt-1 ml-5 text-sm">button.tsx</CollapsibleContent>
            </Collapsible>
          </CollapsibleContent>
        </Collapsible>
      </Example>
    </ComponentPage>
  );
}
