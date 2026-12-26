import { ComponentPage, Example } from "@/components/example";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

const longMessage =
  "The first line of the message.\nThe second line.\nThe third line.\nThe fourth line.\nThe fifth line makes the field grow.";

export default function TextareaPage() {
  return (
    <ComponentPage slug="textarea">
      <Example name="Demo" docs="textarea-demo">
        <Textarea placeholder="Type your message here." />
      </Example>
      <Example name="Field" docs="textarea-field">
        <Field>
          <FieldLabel htmlFor="textarea-message">Message</FieldLabel>
          <FieldDescription>Enter your message below.</FieldDescription>
          <Textarea id="textarea-message" placeholder="Type your message here." />
        </Field>
      </Example>
      <Example name="Disabled" docs="textarea-disabled">
        <Field data-disabled>
          <FieldLabel htmlFor="textarea-disabled">Message</FieldLabel>
          <Textarea id="textarea-disabled" placeholder="Type your message here." disabled />
        </Field>
      </Example>
      <Example name="Invalid" docs="textarea-invalid">
        <Field data-invalid>
          <FieldLabel htmlFor="textarea-invalid">Message</FieldLabel>
          <Textarea id="textarea-invalid" placeholder="Type your message here." aria-invalid />
          <FieldDescription>Please enter a valid message.</FieldDescription>
        </Field>
      </Example>
      <Example name="Button" docs="textarea-button">
        <div className="grid w-full gap-2">
          <Textarea placeholder="Type your message here." />
          <Button>Send message</Button>
        </div>
      </Example>

      <Example name="Long Value">
        <Textarea defaultValue={longMessage} aria-label="Message" />
      </Example>
      <Example name="Width">
        <Textarea className="max-w-48" placeholder="Type your message here." />
      </Example>
    </ComponentPage>
  );
}
