import { ComponentPage, Example } from "@/components/example";
import { Textarea } from "@/components/ui/textarea";

const longMessage =
  "The first line of the message.\nThe second line.\nThe third line.\nThe fourth line.\nThe fifth line makes the field grow.";

export default function TextareaPage() {
  return (
    <ComponentPage slug="textarea">
      <Example name="Default">
        <Textarea placeholder="Type your message here." />
      </Example>
      <Example name="With Value">
        <Textarea defaultValue="Thanks for the help." aria-label="Message" />
      </Example>
      <Example name="Long Value">
        <Textarea defaultValue={longMessage} aria-label="Message" />
      </Example>
      <Example name="Width">
        <Textarea className="max-w-48" placeholder="Type your message here." />
      </Example>
      <Example name="Disabled">
        <div className="flex flex-col gap-2">
          <Textarea placeholder="Type your message here." disabled />
          <Textarea defaultValue="Thanks for the help." aria-label="Message" disabled />
        </div>
      </Example>
      <Example name="Invalid">
        <div className="flex flex-col gap-2">
          <Textarea placeholder="Type your message here." aria-invalid />
          <Textarea defaultValue="Too short." aria-label="Message" aria-invalid />
        </div>
      </Example>
    </ComponentPage>
  );
}
