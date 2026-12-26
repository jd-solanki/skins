import { ComponentPage, Example } from "@/components/example";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const slides = [1, 2, 3, 4, 5];
const notes = [
  "Short note.",
  "A longer note that needs several lines, so it makes this slide taller than its neighbour.",
  "Another short note.",
];

function SquareSlide({ slide }: { slide: number }) {
  return (
    <div className="p-1">
      <Card>
        <CardContent>
          <div className="flex aspect-square items-center justify-center">
            <span className="text-3xl font-semibold">{slide}</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default function CarouselPage() {
  return (
    <ComponentPage slug="carousel">
      <Example name="Default">
        <Carousel className="mx-auto w-full max-w-xs">
          <CarouselContent>
            {slides.map((slide) => (
              <CarouselItem key={slide}>
                <SquareSlide slide={slide} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </Example>
      <Example name="Start Index">
        <Carousel className="mx-auto w-full max-w-xs" opts={{ startIndex: 2 }}>
          <CarouselContent>
            {slides.map((slide) => (
              <CarouselItem key={slide}>
                <SquareSlide slide={slide} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </Example>
      <Example name="Sizes">
        <Carousel className="mx-auto w-full max-w-sm" opts={{ align: "start" }}>
          <CarouselContent>
            {slides.map((slide) => (
              <CarouselItem key={slide} className="basis-1/3">
                <SquareSlide slide={slide} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </Example>
      <Example name="Spacing">
        <Carousel className="mx-auto w-full max-w-sm" opts={{ align: "start" }}>
          <CarouselContent className="-ml-1">
            {slides.map((slide) => (
              <CarouselItem key={slide} className="basis-1/2 pl-1">
                <SquareSlide slide={slide} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </Example>
      <Example name="Vertical">
        <Carousel
          className="mx-auto my-12 w-full max-w-xs"
          orientation="vertical"
          opts={{ align: "start" }}
        >
          <CarouselContent className="h-[270px]">
            {slides.map((slide) => (
              <CarouselItem key={slide} className="basis-1/2">
                <Card>
                  <CardContent>
                    <div className="flex items-center justify-center">
                      <span className="text-3xl font-semibold">{slide}</span>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </Example>
      <Example name="Uneven Slides">
        <Carousel className="mx-auto w-full max-w-sm" opts={{ align: "start" }}>
          <CarouselContent>
            {notes.map((note) => (
              <CarouselItem key={note} className="basis-1/2">
                <div className="h-full rounded-xl border p-4 text-sm">{note}</div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </Example>
      <Example name="Dots" noCounterpart="shadcn/ui's Carousel has no dots." />
    </ComponentPage>
  );
}
