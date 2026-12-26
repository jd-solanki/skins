import { ComponentPage, Example } from "@/components/example";
import { Button } from "@/components/ui/button";
import { Kbd, KbdGroup } from "@/components/ui/kbd";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export default function KbdPage() {
  return (
    <ComponentPage slug="kbd">
      <Example name="Default">
        <Kbd>K</Kbd>
      </Example>
      <Example name="Symbols">
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>⇧</Kbd>
          <Kbd>⌥</Kbd>
          <Kbd>⌃</Kbd>
        </KbdGroup>
      </Example>
      <Example name="Group">
        <p className="text-sm">
          Use{" "}
          <KbdGroup>
            <Kbd>Ctrl</Kbd>
            <span>+</span>
            <Kbd>B</Kbd>
          </KbdGroup>{" "}
          to open the sidebar
        </p>
      </Example>
      <Example name="In Button">
        <Button variant="outline">
          Accept <Kbd>⏎</Kbd>
        </Button>
      </Example>
      <Example name="In Tooltip">
        <div className="flex justify-center p-10">
          <Tooltip>
            <TooltipTrigger render={<Button variant="outline" />}>Save</TooltipTrigger>
            <TooltipContent>
              Save changes{" "}
              <KbdGroup>
                <Kbd>⌘</Kbd>
                <Kbd>S</Kbd>
              </KbdGroup>
            </TooltipContent>
          </Tooltip>
        </div>
      </Example>
      <Example name="Size" noCounterpart="shadcn/ui's Kbd has one size, Nuxt UI's md." />
      <Example
        name="Variant"
        noCounterpart="shadcn/ui's Kbd has one look, Nuxt UI's soft neutral."
      />
    </ComponentPage>
  );
}
