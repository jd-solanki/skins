import { ComponentPage, Example } from "@/components/example";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const paragraphs = Array.from({ length: 10 }, (_, index) => index);

export default function SheetPage() {
  return (
    <ComponentPage slug="sheet">
      <Example name="Right">
        <Sheet>
          <SheetTrigger render={<Button variant="outline" />}>Right</SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Edit profile</SheetTitle>
              <SheetDescription>
                Make changes to your profile here. Click save when you&apos;re done.
              </SheetDescription>
            </SheetHeader>
            <div className="-my-1 flex-1 overflow-y-auto px-6 py-1">
              <p>Your name and username are visible to everyone in the workspace.</p>
            </div>
            <SheetFooter>
              <Button>Save changes</Button>
              <SheetClose render={<Button variant="outline" />}>Cancel</SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </Example>
      <Example name="Left">
        <Sheet>
          <SheetTrigger render={<Button variant="outline" />}>Left</SheetTrigger>
          <SheetContent side="left">
            <SheetHeader>
              <SheetTitle>Edit profile</SheetTitle>
              <SheetDescription>
                Make changes to your profile here. Click save when you&apos;re done.
              </SheetDescription>
            </SheetHeader>
            <div className="-my-1 flex-1 overflow-y-auto px-6 py-1">
              <p>Your name and username are visible to everyone in the workspace.</p>
            </div>
            <SheetFooter>
              <Button>Save changes</Button>
              <SheetClose render={<Button variant="outline" />}>Cancel</SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </Example>
      <Example name="Top">
        <Sheet>
          <SheetTrigger render={<Button variant="outline" />}>Top</SheetTrigger>
          <SheetContent side="top">
            <SheetHeader>
              <SheetTitle>Edit profile</SheetTitle>
              <SheetDescription>
                Make changes to your profile here. Click save when you&apos;re done.
              </SheetDescription>
            </SheetHeader>
            <div className="-my-1 flex-1 overflow-y-auto px-6 py-1">
              <p>Your name and username are visible to everyone in the workspace.</p>
            </div>
            <SheetFooter>
              <Button>Save changes</Button>
              <SheetClose render={<Button variant="outline" />}>Cancel</SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </Example>
      <Example name="Bottom">
        <Sheet>
          <SheetTrigger render={<Button variant="outline" />}>Bottom</SheetTrigger>
          <SheetContent side="bottom">
            <SheetHeader>
              <SheetTitle>Edit profile</SheetTitle>
              <SheetDescription>
                Make changes to your profile here. Click save when you&apos;re done.
              </SheetDescription>
            </SheetHeader>
            <div className="-my-1 flex-1 overflow-y-auto px-6 py-1">
              <p>Your name and username are visible to everyone in the workspace.</p>
            </div>
            <SheetFooter>
              <Button>Save changes</Button>
              <SheetClose render={<Button variant="outline" />}>Cancel</SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </Example>
      <Example name="Form">
        <Sheet>
          <SheetTrigger render={<Button variant="outline" />}>Open Form</SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Edit profile</SheetTitle>
              <SheetDescription>
                Make changes to your profile here. Click save when you&apos;re done.
              </SheetDescription>
            </SheetHeader>
            <div className="-my-1 flex-1 overflow-y-auto px-6 py-1">
              <div className="grid gap-3">
                <Input aria-label="Name" defaultValue="Pedro Duarte" />
                <Input aria-label="Username" defaultValue="@peduarte" />
              </div>
            </div>
            <SheetFooter>
              <Button>Save changes</Button>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </Example>
      <Example name="No Close Button">
        <Sheet>
          <SheetTrigger render={<Button variant="outline" />}>No Close Button</SheetTrigger>
          <SheetContent showCloseButton={false}>
            <SheetHeader>
              <SheetTitle>No Close Button</SheetTitle>
              <SheetDescription>
                This sheet doesn&apos;t have a close button in the top-right corner. Click outside
                to close.
              </SheetDescription>
            </SheetHeader>
          </SheetContent>
        </Sheet>
      </Example>
      <Example name="Scrollable Content">
        <Sheet>
          <SheetTrigger render={<Button variant="outline" />}>Scrollable Content</SheetTrigger>
          <SheetContent side="bottom" className="max-h-[50vh]">
            <SheetHeader>
              <SheetTitle>Scrollable Content</SheetTitle>
              <SheetDescription>
                The footer stays visible while the content scrolls.
              </SheetDescription>
            </SheetHeader>
            <div className="-my-1 flex-1 overflow-y-auto px-6 py-1">
              {paragraphs.map((index) => (
                <p key={index} className="mb-2 leading-relaxed">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
                  incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
                  exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                </p>
              ))}
            </div>
            <SheetFooter>
              <SheetClose render={<Button variant="outline" />}>Close</SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </Example>
    </ComponentPage>
  );
}
