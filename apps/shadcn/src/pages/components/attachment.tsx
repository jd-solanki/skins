import {
  CheckIcon,
  ClockIcon,
  CopyIcon,
  FileCodeIcon,
  FileSearchIcon,
  FileTextIcon,
  FileWarningIcon,
  type LucideIcon,
  RefreshCwIcon,
  TableIcon,
  XIcon,
} from "lucide-react";

import { ComponentPage, Example } from "@/components/example";
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
  AttachmentTrigger,
} from "@/components/ui/attachment";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Spinner } from "@/components/ui/spinner";

const images = [
  {
    name: "workspace.png",
    meta: "PNG · 820 KB",
    src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&auto=format&fit=crop&q=80",
    alt: "Workspace",
  },
  {
    name: "desk-reference.jpg",
    meta: "JPG · 1.1 MB",
    src: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=900&auto=format&fit=crop&q=80",
    alt: "Desk",
  },
  {
    name: "office-reference.jpg",
    meta: "JPG · 940 KB",
    src: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=900&auto=format&fit=crop&q=80",
    alt: "Office",
  },
];

type Item = {
  name: string;
  meta: string;
  icon?: LucideIcon;
  src?: string;
};

const items: Item[] = [
  { name: "briefing-notes.pdf", meta: "PDF · 1.4 MB", icon: FileTextIcon },
  {
    name: "workspace.png",
    meta: "PNG · 820 KB",
    src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&auto=format&fit=crop&q=80",
  },
  { name: "customers.csv", meta: "CSV · 18 KB", icon: TableIcon },
  { name: "renderer.tsx", meta: "TSX · 12 KB", icon: FileCodeIcon },
];

export default function AttachmentPage() {
  return (
    <ComponentPage slug="attachment">
      <Example name="Demo" docs="attachment-demo">
        {" "}
        <div className="mx-auto flex w-full max-w-sm flex-col gap-3 py-12">
          <AttachmentGroup>
            {images.map((image) => (
              <Attachment key={image.name} orientation="vertical">
                <AttachmentMedia variant="image">
                  <img src={image.src} alt={image.alt} />
                </AttachmentMedia>
                <AttachmentContent>
                  <AttachmentTitle>{image.name}</AttachmentTitle>
                  <AttachmentDescription>{image.meta}</AttachmentDescription>
                </AttachmentContent>
              </Attachment>
            ))}
          </AttachmentGroup>
          <Attachment state="uploading" className="w-full">
            <AttachmentMedia>
              <Spinner />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>sales-dashboard.pdf</AttachmentTitle>
              <AttachmentDescription>Uploading · 64%</AttachmentDescription>
            </AttachmentContent>
            <AttachmentActions>
              <AttachmentAction aria-label="Cancel upload">
                <XIcon />
              </AttachmentAction>
            </AttachmentActions>
          </Attachment>
          <Attachment className="w-full">
            <AttachmentMedia>
              <FileCodeIcon />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>message-renderer.tsx</AttachmentTitle>
              <AttachmentDescription>TypeScript · 12 KB</AttachmentDescription>
            </AttachmentContent>
            <AttachmentActions>
              <AttachmentAction aria-label="Remove message-renderer.tsx">
                <XIcon />
              </AttachmentAction>
            </AttachmentActions>
          </Attachment>
        </div>
      </Example>
      <Example name="Image" docs="attachment-image">
        {" "}
        <div className="mx-auto w-full max-w-sm py-12">
          <AttachmentGroup className="w-full">
            {images.map((image) => (
              <Attachment key={image.name} orientation="vertical">
                <AttachmentMedia variant="image">
                  <img src={image.src} alt={image.alt} />
                </AttachmentMedia>
                <AttachmentContent>
                  <AttachmentTitle>{image.name}</AttachmentTitle>
                  <AttachmentDescription>{image.meta}</AttachmentDescription>
                </AttachmentContent>
                <AttachmentActions>
                  <AttachmentAction aria-label={`Remove ${image.name}`}>
                    <XIcon />
                  </AttachmentAction>
                </AttachmentActions>
                <AttachmentTrigger
                  render={
                    <a
                      href={image.src}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${image.name}`}
                    />
                  }
                />
              </Attachment>
            ))}
          </AttachmentGroup>
        </div>
      </Example>
      <Example name="States" docs="attachment-states">
        {" "}
        <div className="mx-auto flex w-full max-w-sm flex-col gap-2 py-12">
          <Attachment state="idle" className="w-full">
            <AttachmentMedia>
              <ClockIcon />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>selected-file.pdf</AttachmentTitle>
              <AttachmentDescription>Ready to upload</AttachmentDescription>
            </AttachmentContent>
            <AttachmentActions>
              <AttachmentAction aria-label="Remove selected-file.pdf">
                <XIcon />
              </AttachmentAction>
            </AttachmentActions>
          </Attachment>
          <Attachment state="uploading" className="w-full">
            <AttachmentMedia>
              <Spinner />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>design-system.zip</AttachmentTitle>
              <AttachmentDescription>Uploading · 64%</AttachmentDescription>
            </AttachmentContent>
            <AttachmentActions>
              <AttachmentAction aria-label="Cancel upload">
                <XIcon />
              </AttachmentAction>
            </AttachmentActions>
          </Attachment>
          <Attachment state="processing" className="w-full">
            <AttachmentMedia>
              <FileTextIcon />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>market-research.pdf</AttachmentTitle>
              <AttachmentDescription>Processing document</AttachmentDescription>
            </AttachmentContent>
            <AttachmentActions>
              <AttachmentAction aria-label="Remove market-research.pdf">
                <XIcon />
              </AttachmentAction>
            </AttachmentActions>
          </Attachment>
          <Attachment state="error" className="w-full">
            <AttachmentMedia>
              <FileWarningIcon />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>financial-model.xlsx</AttachmentTitle>
              <AttachmentDescription>Upload failed. Try again.</AttachmentDescription>
            </AttachmentContent>
            <AttachmentActions>
              <AttachmentAction aria-label="Retry upload">
                <RefreshCwIcon />
              </AttachmentAction>
              <AttachmentAction aria-label="Remove financial-model.xlsx">
                <XIcon />
              </AttachmentAction>
            </AttachmentActions>
          </Attachment>
          <Attachment state="done" className="w-full">
            <AttachmentMedia>
              <CheckIcon />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>uploaded-report.pdf</AttachmentTitle>
              <AttachmentDescription>Uploaded · 1.8 MB</AttachmentDescription>
            </AttachmentContent>
            <AttachmentActions>
              <AttachmentAction aria-label="Remove uploaded-report.pdf">
                <XIcon />
              </AttachmentAction>
            </AttachmentActions>
          </Attachment>
        </div>
      </Example>
      <Example name="Sizes" docs="attachment-sizes">
        {" "}
        <div className="mx-auto flex w-full max-w-sm flex-col gap-3 py-12">
          <Attachment size="default" className="w-full">
            <AttachmentMedia>
              <FileTextIcon />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>Default attachment</AttachmentTitle>
              <AttachmentDescription>PDF · 2.4 MB</AttachmentDescription>
            </AttachmentContent>
          </Attachment>
          <Attachment size="sm" className="w-full">
            <AttachmentMedia>
              <FileTextIcon />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>Small attachment</AttachmentTitle>
              <AttachmentDescription>PDF · 2.4 MB</AttachmentDescription>
            </AttachmentContent>
          </Attachment>
          <Attachment size="xs" className="w-full">
            <AttachmentMedia>
              <FileTextIcon />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>Extra small attachment</AttachmentTitle>
            </AttachmentContent>
          </Attachment>
        </div>
      </Example>
      <Example name="Group" docs="attachment-group">
        {" "}
        <div className="mx-auto w-full max-w-sm py-12">
          <AttachmentGroup className="w-full">
            {items.map((item) => {
              const Icon = item.icon;

              return (
                <Attachment key={item.name} className="w-64">
                  {item.src ? (
                    <AttachmentMedia variant="image">
                      <img src={item.src} alt={item.name} />
                    </AttachmentMedia>
                  ) : Icon ? (
                    <AttachmentMedia>
                      <Icon />
                    </AttachmentMedia>
                  ) : null}
                  <AttachmentContent>
                    <AttachmentTitle>{item.name}</AttachmentTitle>
                    <AttachmentDescription>{item.meta}</AttachmentDescription>
                  </AttachmentContent>
                  <AttachmentActions>
                    <AttachmentAction aria-label={`Remove ${item.name}`}>
                      <XIcon />
                    </AttachmentAction>
                  </AttachmentActions>
                </Attachment>
              );
            })}
          </AttachmentGroup>
        </div>
      </Example>
      <Example name="Trigger" docs="attachment-trigger">
        {" "}
        <div className="mx-auto w-full max-w-sm py-12">
          <Dialog>
            <Attachment className="w-full">
              <AttachmentMedia>
                <FileSearchIcon />
              </AttachmentMedia>
              <AttachmentContent>
                <AttachmentTitle>research-summary.pdf</AttachmentTitle>
                <AttachmentDescription>Open preview dialog</AttachmentDescription>
              </AttachmentContent>
              <AttachmentActions>
                <AttachmentAction aria-label="Copy link">
                  <CopyIcon />
                </AttachmentAction>
                <AttachmentAction aria-label="Remove research-summary.pdf">
                  <XIcon />
                </AttachmentAction>
              </AttachmentActions>
              <DialogTrigger
                render={<AttachmentTrigger aria-label="Preview research-summary.pdf" />}
              />
            </Attachment>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>research-summary.pdf</DialogTitle>
                <DialogDescription>
                  The attachment trigger fills the card and opens the dialog, while the actions stay
                  independently clickable above it.
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>
        </div>
      </Example>
      <Example name="Small With Action">
        <div className="flex w-full max-w-sm flex-col gap-3">
          {(["sm", "xs"] as const).map((size) => (
            <Attachment key={size} size={size} className="w-full">
              <AttachmentMedia>
                <FileTextIcon />
              </AttachmentMedia>
              <AttachmentContent>
                <AttachmentTitle>report.pdf</AttachmentTitle>
                <AttachmentDescription>PDF · 2.4 MB</AttachmentDescription>
              </AttachmentContent>
              <AttachmentActions>
                <AttachmentAction aria-label="Remove report.pdf">
                  <XIcon />
                </AttachmentAction>
              </AttachmentActions>
            </Attachment>
          ))}
        </div>
      </Example>
      <Example name="Long Title">
        <Attachment size="xs" className="w-full max-w-sm">
          <AttachmentMedia>
            <FileTextIcon />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>
              a-file-name-that-is-far-too-long-to-fit-on-the-single-line-of-its-card.pdf
            </AttachmentTitle>
          </AttachmentContent>
          <AttachmentActions>
            <AttachmentAction aria-label="Remove file">
              <XIcon />
            </AttachmentAction>
          </AttachmentActions>
        </Attachment>
      </Example>
      <Example name="Vertical Icon">
        <Attachment orientation="vertical">
          <AttachmentMedia>
            <FileTextIcon />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>briefing-notes.pdf</AttachmentTitle>
            <AttachmentDescription>PDF · 1.4 MB</AttachmentDescription>
          </AttachmentContent>
        </Attachment>
      </Example>
      <Example
        name="Thumbnail"
        noCounterpart="shadcn/ui's Attachment has no variant that shows the preview alone."
      />
    </ComponentPage>
  );
}
