import { ComponentPage, Example } from "@/components/example";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const paragraphs = Array.from({ length: 10 }, (_, index) => index);

function LongText() {
  return (
    <div className="-mx-4 max-h-[50vh] overflow-y-auto px-4">
      {paragraphs.map((index) => (
        <p key={index} className="mb-4 leading-normal">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt
          ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation
          ullamco laboris nisi ut aliquip ex ea commodo consequat.
        </p>
      ))}
    </div>
  );
}

export default function DialogPage() {
  return (
    <ComponentPage slug="dialog">
      <Example name="Default">
        <Dialog>
          <DialogTrigger render={<Button variant="outline" />}>Open Dialog</DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit profile</DialogTitle>
              <DialogDescription>
                Make changes to your profile here. Click save when you&apos;re done.
              </DialogDescription>
            </DialogHeader>
            <p>Your name and username are visible to everyone in the workspace.</p>
            <DialogFooter>
              <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
              <Button>Save changes</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </Example>
      <Example name="Small">
        <Dialog>
          <DialogTrigger render={<Button variant="outline" />}>Open Small</DialogTrigger>
          <DialogContent className="sm:max-w-sm">
            <DialogHeader>
              <DialogTitle>Edit profile</DialogTitle>
              <DialogDescription>
                Make changes to your profile here. Click save when you&apos;re done.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
              <Button>Save changes</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </Example>
      <Example name="Custom Close Button">
        <Dialog>
          <DialogTrigger render={<Button variant="outline" />}>Share</DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Share link</DialogTitle>
              <DialogDescription>
                Anyone who has this link will be able to view this.
              </DialogDescription>
            </DialogHeader>
            <p>https://ui.shadcn.com/docs/installation</p>
            <DialogFooter className="sm:justify-start">
              <DialogClose render={<Button />}>Close</DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </Example>
      <Example name="No Close Button">
        <Dialog>
          <DialogTrigger render={<Button variant="outline" />}>No Close Button</DialogTrigger>
          <DialogContent showCloseButton={false}>
            <DialogHeader>
              <DialogTitle>No Close Button</DialogTitle>
              <DialogDescription>
                This dialog doesn&apos;t have a close button in the top-right corner.
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </Example>
      <Example name="Description With Link">
        <Dialog>
          <DialogTrigger render={<Button variant="outline" />}>Accept Terms</DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Terms of service</DialogTitle>
              <DialogDescription>
                Read the <a href="#terms">terms of service</a> before you continue.
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </Example>
      <Example name="Scrollable Content">
        <Dialog>
          <DialogTrigger render={<Button variant="outline" />}>Scrollable Content</DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Scrollable Content</DialogTitle>
              <DialogDescription>This is a dialog with scrollable content.</DialogDescription>
            </DialogHeader>
            <LongText />
          </DialogContent>
        </Dialog>
      </Example>
      <Example name="Sticky Footer">
        <Dialog>
          <DialogTrigger render={<Button variant="outline" />}>Sticky Footer</DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Sticky Footer</DialogTitle>
              <DialogDescription>
                This dialog has a sticky footer that stays visible while the content scrolls.
              </DialogDescription>
            </DialogHeader>
            <LongText />
            <DialogFooter>
              <DialogClose render={<Button variant="outline" />}>Close</DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </Example>
    </ComponentPage>
  );
}
