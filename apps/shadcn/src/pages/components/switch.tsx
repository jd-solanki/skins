import { ComponentPage, Example } from "@/components/example";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldTitle,
} from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export default function SwitchPage() {
  return (
    <ComponentPage slug="switch">
      <Example name="Demo" docs="switch-demo">
        <div className="flex items-center space-x-2">
          <Switch id="airplane-mode" />
          <Label htmlFor="airplane-mode">Airplane Mode</Label>
        </div>
      </Example>
      <Example name="Description" docs="switch-description">
        <Field orientation="horizontal" className="max-w-sm">
          <FieldContent>
            <FieldLabel htmlFor="switch-focus-mode">Share across devices</FieldLabel>
            <FieldDescription>
              Focus is shared across devices, and turns off when you leave the app.
            </FieldDescription>
          </FieldContent>
          <Switch id="switch-focus-mode" />
        </Field>
      </Example>
      <Example
        name="Choice Card"
        docs="switch-choice-card"
        noCounterpart="Nuxt UI's Switch has no card variant. A FormField puts the label before the switch, but has no card either."
      >
        <FieldGroup className="w-full max-w-sm">
          <FieldLabel htmlFor="switch-share">
            <Field orientation="horizontal">
              <FieldContent>
                <FieldTitle>Share across devices</FieldTitle>
                <FieldDescription>
                  Focus is shared across devices, and turns off when you leave the app.
                </FieldDescription>
              </FieldContent>
              <Switch id="switch-share" />
            </Field>
          </FieldLabel>
          <FieldLabel htmlFor="switch-notifications">
            <Field orientation="horizontal">
              <FieldContent>
                <FieldTitle>Enable notifications</FieldTitle>
                <FieldDescription>
                  Receive notifications when focus mode is enabled or disabled.
                </FieldDescription>
              </FieldContent>
              <Switch id="switch-notifications" defaultChecked />
            </Field>
          </FieldLabel>
        </FieldGroup>
      </Example>
      <Example name="Disabled" docs="switch-disabled">
        <Field orientation="horizontal" data-disabled className="w-fit">
          <Switch id="switch-disabled-unchecked" disabled />
          <FieldLabel htmlFor="switch-disabled-unchecked">Disabled</FieldLabel>
        </Field>
      </Example>
      <Example name="Invalid" docs="switch-invalid">
        <Field orientation="horizontal" className="max-w-sm" data-invalid>
          <FieldContent>
            <FieldLabel htmlFor="switch-terms">Accept terms and conditions</FieldLabel>
            <FieldDescription>
              You must accept the terms and conditions to continue.
            </FieldDescription>
          </FieldContent>
          <Switch id="switch-terms" aria-invalid />
        </Field>
      </Example>
      <Example name="Size" docs="switch-sizes">
        <FieldGroup className="w-full max-w-[10rem]">
          <Field orientation="horizontal">
            <Switch id="switch-size-sm" size="sm" />
            <FieldLabel htmlFor="switch-size-sm">Small</FieldLabel>
          </Field>
          <Field orientation="horizontal">
            <Switch id="switch-size-default" size="default" />
            <FieldLabel htmlFor="switch-size-default">Default</FieldLabel>
          </Field>
        </FieldGroup>
      </Example>
      <Example name="Checked">
        <Switch defaultChecked aria-label="Airplane Mode" />
      </Example>
      <Example name="Switch First">
        <div className="w-72">
          <Field orientation="horizontal">
            <Switch id="switch-first" defaultChecked />
            <FieldContent>
              <FieldLabel htmlFor="switch-first">Share across devices</FieldLabel>
              <FieldDescription>
                Focus is shared across devices, and turns off when you leave the app.
              </FieldDescription>
            </FieldContent>
          </Field>
        </div>
      </Example>
      <Example name="Invalid Checked">
        <div className="w-72">
          <Field orientation="horizontal" data-invalid>
            <Switch id="switch-invalid-checked" aria-invalid defaultChecked />
            <FieldLabel htmlFor="switch-invalid-checked">Enable notifications</FieldLabel>
          </Field>
        </div>
      </Example>
      <Example name="Disabled Checked">
        <div className="w-72">
          <Field orientation="horizontal" data-disabled>
            <Switch id="switch-disabled-checked" disabled defaultChecked />
            <FieldLabel htmlFor="switch-disabled-checked">Share across devices</FieldLabel>
          </Field>
        </div>
      </Example>
    </ComponentPage>
  );
}
