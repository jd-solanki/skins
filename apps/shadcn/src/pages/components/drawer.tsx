import { ComponentPage, Example } from "@/components/example";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Toaster } from "@/components/ui/sonner";
import { DrawerDemo } from "@/examples/drawer/demo";
import { DrawerNested } from "@/examples/drawer/nested";
import { DrawerDialogDemo } from "@/examples/drawer/responsive";

const paragraphs = Array.from({ length: 10 }, (_, index) => index);
const SNAP_POINTS = ["31rem", 1];

export default function DrawerPage() {
  return (
    <ComponentPage slug="drawer">
      <Example name="Demo" docs="drawer-demo">
        <DrawerDemo />
      </Example>
      <Example name="Position" docs="drawer-sides">
        <Drawer swipeDirection="left">
          <DrawerTrigger render={<Button variant="secondary" />}>Open Left Drawer</DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Move Goal</DrawerTitle>
              <DrawerDescription>Set your daily activity goal.</DrawerDescription>
            </DrawerHeader>
            <div className="flex-1 p-4">
              <div className="size-full rounded-2xl bg-muted" />
            </div>
            <DrawerFooter>
              <DrawerClose render={<Button />}>Close</DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </Example>
      <Example name="Swipe Handle" docs="drawer-swipe-handle">
        <Drawer showSwipeHandle>
          <DrawerTrigger render={<Button variant="secondary" />}>Open Drawer</DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Drawer</DrawerTitle>
              <DrawerDescription>Drawer with a swipe handle.</DrawerDescription>
            </DrawerHeader>
            <div className="flex-1 p-4">
              <div className="rounded-2xl bg-muted group-data-[swipe-axis=x]/drawer-popup:size-full group-data-[swipe-axis=y]/drawer-popup:h-80 group-data-[swipe-axis=y]/drawer-popup:w-full" />
            </div>
            <DrawerFooter>
              <DrawerClose render={<Button />}>Close</DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </Example>
      <Example name="Nested" docs="drawer-nested">
        <DrawerNested />
      </Example>
      <Example name="Non Modal" docs="drawer-non-modal">
        <Drawer modal={false} disablePointerDismissal swipeDirection="right">
          <DrawerTrigger render={<Button variant="outline" />}>Non Modal</DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Non Modal Drawer</DrawerTitle>
            </DrawerHeader>
            <div className="flex-1 p-4">
              <div className="rounded-2xl bg-muted group-data-[swipe-axis=x]/drawer-popup:size-full group-data-[swipe-axis=y]/drawer-popup:h-80 group-data-[swipe-axis=y]/drawer-popup:w-full" />
            </div>
            <DrawerFooter>
              <DrawerClose render={<Button />}>Close</DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </Example>
      <Example name="Snap Points" docs="drawer-snap-points">
        <Drawer snapPoints={SNAP_POINTS} showSwipeHandle>
          <DrawerTrigger render={<Button variant="outline" />}>Open Snap Drawer</DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Snap points</DrawerTitle>
              <DrawerDescription>
                Drag the drawer to snap between a compact peek and a near full-height view.
              </DrawerDescription>
            </DrawerHeader>
            <div className="flex-1 p-4">
              <div className="rounded-2xl bg-muted group-data-[swipe-axis=x]/drawer-popup:size-full group-data-[swipe-axis=y]/drawer-popup:h-80 group-data-[swipe-axis=y]/drawer-popup:w-full" />
            </div>
            <DrawerFooter>
              <DrawerClose render={<Button />}>Close</DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </Example>
      <Example name="Responsive" docs="drawer-dialog">
        <DrawerDialogDemo />
      </Example>
      <Example name="Top">
        <Drawer swipeDirection="up" showSwipeHandle>
          <DrawerTrigger render={<Button variant="outline" />}>Open Drawer</DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Move Goal</DrawerTitle>
              <DrawerDescription>Set your daily activity goal.</DrawerDescription>
            </DrawerHeader>
            <div className="flex-1 p-4">
              <div className="h-80 rounded-2xl bg-muted" />
            </div>
            <DrawerFooter>
              <Button>Save</Button>
              <DrawerClose render={<Button variant="outline" />}>Close</DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </Example>
      <Example name="Left">
        <Drawer swipeDirection="left" showSwipeHandle>
          <DrawerTrigger render={<Button variant="outline" />}>Open Drawer</DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Move Goal</DrawerTitle>
              <DrawerDescription>Set your daily activity goal.</DrawerDescription>
            </DrawerHeader>
            <div className="flex-1 p-4">
              <div className="size-full rounded-2xl bg-muted" />
            </div>
            <DrawerFooter>
              <Button>Save</Button>
              <DrawerClose render={<Button variant="outline" />}>Close</DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </Example>
      <Example name="Right">
        <Drawer swipeDirection="right" showSwipeHandle>
          <DrawerTrigger render={<Button variant="outline" />}>Open Drawer</DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Move Goal</DrawerTitle>
              <DrawerDescription>Set your daily activity goal.</DrawerDescription>
            </DrawerHeader>
            <div className="flex-1 p-4">
              <div className="size-full rounded-2xl bg-muted" />
            </div>
            <DrawerFooter>
              <Button>Save</Button>
              <DrawerClose render={<Button variant="outline" />}>Close</DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </Example>
      <Example name="Scrollable Content">
        <Drawer swipeDirection="right">
          <DrawerTrigger render={<Button variant="outline" />}>Open Drawer</DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Move Goal</DrawerTitle>
              <DrawerDescription>
                The footer stays visible while the content scrolls.
              </DrawerDescription>
            </DrawerHeader>
            <div className="flex-1 overflow-y-auto p-4">
              {paragraphs.map((index) => (
                <p key={index} className="mb-2 leading-relaxed">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
                  incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
                  exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                </p>
              ))}
            </div>
            <DrawerFooter>
              <Button>Save</Button>
              <DrawerClose render={<Button variant="outline" />}>Close</DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </Example>
      <Toaster />
    </ComponentPage>
  );
}
