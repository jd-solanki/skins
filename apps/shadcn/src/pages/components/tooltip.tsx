import { SaveIcon } from "lucide-react";

import { ComponentPage, Example } from "@/components/example";
import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const sides = ["left", "top", "bottom", "right"] as const;

export default function TooltipPage() {
  return (
    <ComponentPage slug="tooltip">
      <Example name="Demo" docs="tooltip-demo">
        <div className="flex justify-center p-10">
          <Tooltip>
            <TooltipTrigger render={<Button variant="outline" />}>Hover</TooltipTrigger>
            <TooltipContent>
              <p>Add to library</p>
            </TooltipContent>
          </Tooltip>
        </div>
      </Example>
      <Example name="Side" docs="tooltip-sides">
        <div className="flex flex-wrap justify-center gap-2 p-10">
          {sides.map((side) => (
            <Tooltip key={side}>
              <TooltipTrigger render={<Button variant="outline" className="w-fit capitalize" />}>
                {side}
              </TooltipTrigger>
              <TooltipContent side={side}>
                <p>Add to library</p>
              </TooltipContent>
            </Tooltip>
          ))}
        </div>
      </Example>
      <Example name="With Keyboard Shortcut" docs="tooltip-keyboard">
        <div className="flex justify-center p-10">
          <Tooltip>
            <TooltipTrigger render={<Button variant="outline" size="icon-sm" />}>
              <SaveIcon />
            </TooltipTrigger>
            <TooltipContent>
              Save Changes <Kbd>S</Kbd>
            </TooltipContent>
          </Tooltip>
        </div>
      </Example>
      <Example name="Disabled Button" docs="tooltip-disabled">
        <div className="flex justify-center p-10">
          <Tooltip>
            <TooltipTrigger render={<span className="inline-block w-fit" />}>
              <Button variant="outline" disabled>
                Disabled
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>This feature is currently unavailable</p>
            </TooltipContent>
          </Tooltip>
        </div>
      </Example>
      <Example name="Long Text">
        <div className="flex justify-center p-10">
          <Tooltip>
            <TooltipTrigger render={<Button variant="outline" />}>Library</TooltipTrigger>
            <TooltipContent>
              <p>
                Members of this workspace can see the library, but only owners can add new items to
                it.
              </p>
            </TooltipContent>
          </Tooltip>
        </div>
      </Example>
    </ComponentPage>
  );
}
