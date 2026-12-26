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

const paragraphs = Array.from({ length: 10 }, (_, index) => index);
const snapPoints = ["496px", 1];

export default function DrawerPage() {
  return (
    <ComponentPage slug="drawer">
      <Example name="Default">
        <Drawer>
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
      <Example name="Swipe Handle">
        <Drawer showSwipeHandle>
          <DrawerTrigger render={<Button variant="outline" />}>Open Drawer</DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Move Goal</DrawerTitle>
              <DrawerDescription>Drawer with a swipe handle.</DrawerDescription>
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
      <Example name="Snap Points">
        <Drawer showSwipeHandle snapPoints={snapPoints}>
          <DrawerTrigger render={<Button variant="outline" />}>Open Drawer</DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Move Goal</DrawerTitle>
              <DrawerDescription>
                Drag the drawer to snap between a compact peek and a near full-height view.
              </DrawerDescription>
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
      <Example name="Nested">
        <Drawer>
          <DrawerTrigger render={<Button variant="outline" />}>Open Drawer</DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Drawer</DrawerTitle>
              <DrawerDescription>Open another drawer from the same direction.</DrawerDescription>
            </DrawerHeader>
            <div className="flex-1 p-4">
              <div className="h-80 rounded-2xl bg-muted" />
            </div>
            <DrawerFooter>
              <Drawer>
                <DrawerTrigger render={<Button variant="outline" />}>
                  Open Nested Drawer
                </DrawerTrigger>
                <DrawerContent>
                  <DrawerHeader>
                    <DrawerTitle>Nested Drawer</DrawerTitle>
                    <DrawerDescription>
                      The parent drawer stays mounted behind this one.
                    </DrawerDescription>
                  </DrawerHeader>
                  <DrawerFooter>
                    <DrawerClose render={<Button />}>Close</DrawerClose>
                  </DrawerFooter>
                </DrawerContent>
              </Drawer>
              <DrawerClose render={<Button variant="outline" />}>Close</DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </Example>
    </ComponentPage>
  );
}
