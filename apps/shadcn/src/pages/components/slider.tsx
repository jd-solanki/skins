import { ComponentPage, Example } from "@/components/example";
import { Slider } from "@/components/ui/slider";
import { SliderControlled } from "@/examples/slider/controlled";

export default function SliderPage() {
  return (
    <ComponentPage slug="slider">
      <Example name="Demo" docs="slider-demo">
        <Slider defaultValue={[75]} max={100} step={1} className="mx-auto w-full max-w-xs" />
      </Example>
      <Example name="Range" docs="slider-range">
        <Slider defaultValue={[25, 50]} max={100} step={5} className="mx-auto w-full max-w-xs" />
      </Example>
      <Example name="Multiple Thumbs" docs="slider-multiple">
        <Slider
          defaultValue={[10, 20, 70]}
          max={100}
          step={10}
          className="mx-auto w-full max-w-xs"
        />
      </Example>
      <Example name="Vertical" docs="slider-vertical">
        <div className="mx-auto flex w-full max-w-xs items-center justify-center gap-6">
          <Slider defaultValue={[50]} max={100} step={1} orientation="vertical" className="h-40" />
          <Slider defaultValue={[25]} max={100} step={1} orientation="vertical" className="h-40" />
        </div>
      </Example>
      <Example name="Controlled" docs="slider-controlled">
        <SliderControlled />
      </Example>
      <Example name="Disabled" docs="slider-disabled">
        <Slider
          defaultValue={[50]}
          max={100}
          step={1}
          disabled
          className="mx-auto w-full max-w-xs"
        />
      </Example>
      <Example name="Minimum and Maximum">
        <div className="flex w-full max-w-xs flex-col gap-6">
          <Slider defaultValue={[0]} />
          <Slider defaultValue={[100]} />
        </div>
      </Example>
      <Example name="Vertical Range">
        <div className="flex h-40 w-full max-w-xs justify-center">
          <Slider defaultValue={[25, 75]} orientation="vertical" />
        </div>
      </Example>
    </ComponentPage>
  );
}
