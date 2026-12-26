import { ComponentPage, Example } from "@/components/example";
import { Slider } from "@/components/ui/slider";

export default function SliderPage() {
  return (
    <ComponentPage slug="slider">
      <Example name="Default">
        <div className="w-full max-w-xs">
          <Slider defaultValue={[75]} />
        </div>
      </Example>
      <Example name="Range">
        <div className="w-full max-w-xs">
          <Slider defaultValue={[25, 50]} />
        </div>
      </Example>
      <Example name="Multiple">
        <div className="w-full max-w-xs">
          <Slider defaultValue={[10, 20, 70]} />
        </div>
      </Example>
      <Example name="Minimum and Maximum">
        <div className="flex w-full max-w-xs flex-col gap-6">
          <Slider defaultValue={[0]} />
          <Slider defaultValue={[100]} />
        </div>
      </Example>
      <Example name="Vertical">
        <div className="flex h-40 w-full max-w-xs justify-center gap-6">
          <Slider defaultValue={[50]} orientation="vertical" />
          <Slider defaultValue={[25, 75]} orientation="vertical" />
        </div>
      </Example>
      <Example name="Disabled">
        <div className="w-full max-w-xs">
          <Slider defaultValue={[50]} disabled />
        </div>
      </Example>
    </ComponentPage>
  );
}
