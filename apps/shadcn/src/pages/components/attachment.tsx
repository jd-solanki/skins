import {
  ClockIcon,
  CopyIcon,
  FileTextIcon,
  FileWarningIcon,
  RefreshCwIcon,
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
import { Spinner } from "@/components/ui/spinner";

const picture = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" fill="#8ecae6"/><circle cx="40" cy="40" r="20" fill="#023047"/></svg>',
)}`;

const sizes = [
  { size: "default", name: "default.pdf" },
  { size: "sm", name: "small.pdf" },
  { size: "xs", name: "extra-small.pdf" },
] as const;

export default function AttachmentPage() {
  return (
    <ComponentPage slug="attachment">
      <Example name="Default">
        <Attachment>
          <AttachmentMedia>
            <FileTextIcon />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>briefing-notes.pdf</AttachmentTitle>
            <AttachmentDescription>PDF · 1.4 MB</AttachmentDescription>
          </AttachmentContent>
        </Attachment>
      </Example>
      <Example name="Size">
        <div className="flex w-full max-w-sm flex-col gap-3">
          {sizes.map(({ size, name }) => (
            <Attachment key={size} size={size} className="w-full">
              <AttachmentMedia>
                <FileTextIcon />
              </AttachmentMedia>
              <AttachmentContent>
                <AttachmentTitle>{name}</AttachmentTitle>
                <AttachmentDescription>PDF · 2.4 MB</AttachmentDescription>
              </AttachmentContent>
              <AttachmentActions>
                <AttachmentAction aria-label={`Remove ${name}`}>
                  <XIcon />
                </AttachmentAction>
              </AttachmentActions>
            </Attachment>
          ))}
        </div>
      </Example>
      <Example name="Title Only">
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
      <Example name="Uploading">
        <Attachment state="uploading" className="w-full max-w-sm">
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
      </Example>
      <Example name="Error">
        <Attachment state="error" className="w-full max-w-sm">
          <AttachmentMedia>
            <FileWarningIcon />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>financial-model.xlsx</AttachmentTitle>
            <AttachmentDescription>Upload failed. Try again.</AttachmentDescription>
          </AttachmentContent>
          <AttachmentActions>
            <AttachmentAction aria-label="Remove financial-model.xlsx">
              <XIcon />
            </AttachmentAction>
          </AttachmentActions>
        </Attachment>
      </Example>
      <Example name="Image">
        <div className="flex flex-wrap items-start gap-3">
          <Attachment>
            <AttachmentMedia variant="image">
              <img src={picture} alt="workspace.png" />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>workspace.png</AttachmentTitle>
              <AttachmentDescription>PNG · 820 KB</AttachmentDescription>
            </AttachmentContent>
          </Attachment>
          <Attachment orientation="vertical">
            <AttachmentMedia variant="image">
              <img src={picture} alt="workspace.png" />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>workspace.png</AttachmentTitle>
              <AttachmentDescription>PNG · 820 KB</AttachmentDescription>
            </AttachmentContent>
            <AttachmentActions>
              <AttachmentAction aria-label="Remove workspace.png">
                <XIcon />
              </AttachmentAction>
            </AttachmentActions>
          </Attachment>
        </div>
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
      <Example name="Link">
        <Attachment className="w-full max-w-sm">
          <AttachmentMedia>
            <FileTextIcon />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>research-summary.pdf</AttachmentTitle>
            <AttachmentDescription>Open the file</AttachmentDescription>
          </AttachmentContent>
          <AttachmentTrigger render={<a href="#file" aria-label="Open research-summary.pdf" />} />
        </Attachment>
      </Example>
      <Example
        name="Waiting"
        noCounterpart="Nuxt UI's ChatAttachment has no look for a file that waits to be uploaded. Its idle status is shadcn/ui's done."
      >
        <Attachment state="idle">
          <AttachmentMedia>
            <ClockIcon />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>selected-file.pdf</AttachmentTitle>
            <AttachmentDescription>Ready to upload</AttachmentDescription>
          </AttachmentContent>
        </Attachment>
      </Example>
      <Example name="Processing" noCounterpart="Nuxt UI's ChatAttachment has no processing status.">
        <Attachment state="processing">
          <AttachmentMedia>
            <FileTextIcon />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>market-research.pdf</AttachmentTitle>
            <AttachmentDescription>Processing document</AttachmentDescription>
          </AttachmentContent>
        </Attachment>
      </Example>
      <Example
        name="More Actions"
        noCounterpart="Nuxt UI's ChatAttachment has one button, which removes the file, and no slot for more."
      >
        <Attachment>
          <AttachmentMedia>
            <FileTextIcon />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>briefing-notes.pdf</AttachmentTitle>
            <AttachmentDescription>PDF · 1.4 MB</AttachmentDescription>
          </AttachmentContent>
          <AttachmentActions>
            <AttachmentAction aria-label="Copy link">
              <CopyIcon />
            </AttachmentAction>
            <AttachmentAction aria-label="Refresh">
              <RefreshCwIcon />
            </AttachmentAction>
          </AttachmentActions>
        </Attachment>
      </Example>
      <Example name="Group" noCounterpart="Nuxt UI has no component for a row of attachments.">
        <AttachmentGroup className="w-full max-w-sm">
          {["briefing-notes.pdf", "customers.csv", "renderer.tsx"].map((name) => (
            <Attachment key={name} className="w-64">
              <AttachmentMedia>
                <FileTextIcon />
              </AttachmentMedia>
              <AttachmentContent>
                <AttachmentTitle>{name}</AttachmentTitle>
              </AttachmentContent>
            </Attachment>
          ))}
        </AttachmentGroup>
      </Example>
      <Example
        name="Thumbnail"
        noCounterpart="shadcn/ui's Attachment has no variant that shows the preview alone."
      />
    </ComponentPage>
  );
}
