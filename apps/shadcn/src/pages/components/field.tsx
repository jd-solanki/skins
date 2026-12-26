import { ComponentPage, Example } from "@/components/example";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

export default function FieldPage() {
  return (
    <ComponentPage slug="field">
      <Example name="Default">
        <FieldGroup className="max-w-xs">
          <Field>
            <FieldLabel htmlFor="username">Username</FieldLabel>
            <Input id="username" placeholder="Max Leiter" />
          </Field>
          <Field>
            <FieldLabel htmlFor="email">Email</FieldLabel>
            <Input id="email" type="email" placeholder="m@example.com" />
          </Field>
        </FieldGroup>
      </Example>
      <Example name="Description">
        <FieldGroup className="max-w-xs">
          <Field>
            <FieldLabel htmlFor="new-username">Username</FieldLabel>
            <Input id="new-username" placeholder="Max Leiter" />
            <FieldDescription>Choose a unique username for your account.</FieldDescription>
          </Field>
          <Field>
            <FieldLabel htmlFor="password">Password</FieldLabel>
            <FieldDescription>Must be at least 8 characters long.</FieldDescription>
            <Input id="password" type="password" placeholder="••••••••" />
          </Field>
        </FieldGroup>
      </Example>
      <Example name="Textarea">
        <Field className="max-w-xs">
          <FieldLabel htmlFor="feedback">Feedback</FieldLabel>
          <Textarea id="feedback" placeholder="Your feedback helps us improve..." rows={4} />
          <FieldDescription>Share your thoughts about our service.</FieldDescription>
        </Field>
      </Example>
      <Example name="Invalid">
        <FieldGroup className="max-w-xs">
          <Field data-invalid="true">
            <FieldLabel htmlFor="invalid-email">Email</FieldLabel>
            <Input id="invalid-email" defaultValue="m@example" aria-invalid />
            <FieldError>Enter a valid email address.</FieldError>
          </Field>
          <Field data-invalid="true">
            <FieldLabel htmlFor="invalid-password">Password</FieldLabel>
            <FieldDescription>Must be at least 8 characters long.</FieldDescription>
            <Input id="invalid-password" type="password" defaultValue="secret" aria-invalid />
          </Field>
        </FieldGroup>
      </Example>
      <Example name="Disabled">
        <Field className="max-w-xs" data-disabled="true">
          <FieldLabel htmlFor="disabled-email">Email</FieldLabel>
          <Input id="disabled-email" placeholder="m@example.com" disabled />
          <FieldDescription>Your team manages this address.</FieldDescription>
        </Field>
      </Example>
      <Example name="Horizontal">
        <FieldGroup className="max-w-sm">
          <Field orientation="horizontal">
            <FieldLabel htmlFor="two-factor">Multi-factor authentication</FieldLabel>
            <Switch id="two-factor" />
          </Field>
          <Field orientation="horizontal">
            <FieldContent>
              <FieldLabel htmlFor="sync">Sync folders</FieldLabel>
              <FieldDescription>
                Your Desktop and Documents folders are synced with your other devices.
              </FieldDescription>
            </FieldContent>
            <Switch id="sync" defaultChecked />
          </Field>
        </FieldGroup>
      </Example>
      <Example
        name="Fieldset"
        noCounterpart="Nuxt UI's FormField wraps one control. It has no fieldset, legend or field group."
      >
        <FieldSet className="max-w-xs">
          <FieldLegend>Address Information</FieldLegend>
          <FieldDescription>We need your address to deliver your order.</FieldDescription>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="street">Street Address</FieldLabel>
              <Input id="street" placeholder="123 Main St" />
            </Field>
          </FieldGroup>
        </FieldSet>
      </Example>
      <Example
        name="Responsive"
        noCounterpart="Nuxt UI's FormField is vertical or horizontal. It cannot switch with the width of its container."
      >
        <FieldGroup>
          <Field orientation="responsive">
            <FieldContent>
              <FieldLabel htmlFor="name">Name</FieldLabel>
              <FieldDescription>Provide your full name for identification</FieldDescription>
            </FieldContent>
            <Input id="name" placeholder="Evil Rabbit" />
          </Field>
        </FieldGroup>
      </Example>
      <Example
        name="Hint and Required"
        noCounterpart="shadcn/ui's Field has no hint beside the label and no mark for a required field."
      />
      <Example name="Size" noCounterpart="shadcn/ui's Field has one size, Nuxt UI's md." />
    </ComponentPage>
  );
}
