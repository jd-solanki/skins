import { ComponentPage, Example } from "@/components/example";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldTitle,
} from "@/components/ui/field";
import { Switch } from "@/components/ui/switch";

export default function SwitchPage() {
  return (
    <ComponentPage slug="switch">
      <Example name="Default">
        <Switch aria-label="Airplane Mode" />
      </Example>
      <Example name="Checked">
        <Switch defaultChecked aria-label="Airplane Mode" />
      </Example>
      <Example name="With Label">
        <div className="w-72">
          <Field orientation="horizontal">
            <Switch id="switch-label" />
            <FieldLabel htmlFor="switch-label">Airplane Mode</FieldLabel>
          </Field>
        </div>
      </Example>
      <Example name="Description">
        <div className="w-72">
          <Field orientation="horizontal">
            <Switch id="switch-description" defaultChecked />
            <FieldContent>
              <FieldLabel htmlFor="switch-description">Share across devices</FieldLabel>
              <FieldDescription>
                Focus is shared across devices, and turns off when you leave the app.
              </FieldDescription>
            </FieldContent>
          </Field>
        </div>
      </Example>
      <Example name="Size">
        <div className="flex w-72 flex-col gap-3">
          <Field orientation="horizontal">
            <Switch id="switch-small" size="sm" />
            <FieldLabel htmlFor="switch-small">Small</FieldLabel>
          </Field>
          <Field orientation="horizontal">
            <Switch id="switch-small-checked" size="sm" defaultChecked />
            <FieldLabel htmlFor="switch-small-checked">Small, checked</FieldLabel>
          </Field>
          <Field orientation="horizontal">
            <Switch id="switch-default" />
            <FieldLabel htmlFor="switch-default">Default</FieldLabel>
          </Field>
        </div>
      </Example>
      <Example name="Invalid">
        <div className="flex w-72 flex-col gap-3">
          <Field orientation="horizontal" data-invalid>
            <Switch id="switch-invalid" aria-invalid />
            <FieldLabel htmlFor="switch-invalid">Accept terms and conditions</FieldLabel>
          </Field>
          <Field orientation="horizontal" data-invalid>
            <Switch id="switch-invalid-checked" aria-invalid defaultChecked />
            <FieldLabel htmlFor="switch-invalid-checked">Enable notifications</FieldLabel>
          </Field>
        </div>
      </Example>
      <Example name="Disabled">
        <div className="flex w-72 flex-col gap-3">
          <Field orientation="horizontal" data-disabled>
            <Switch id="switch-disabled" disabled />
            <FieldLabel htmlFor="switch-disabled">Airplane Mode</FieldLabel>
          </Field>
          <Field orientation="horizontal" data-disabled>
            <Switch id="switch-disabled-checked" disabled defaultChecked />
            <FieldLabel htmlFor="switch-disabled-checked">Share across devices</FieldLabel>
          </Field>
        </div>
      </Example>
      <Example
        name="Choice Card"
        noCounterpart="Nuxt UI's Switch has no card variant, and always puts the switch before its label."
      >
        <div className="w-full max-w-sm">
          <FieldLabel htmlFor="switch-card">
            <Field orientation="horizontal">
              <FieldContent>
                <FieldTitle>Share across devices</FieldTitle>
                <FieldDescription>
                  Focus is shared across devices, and turns off when you leave the app.
                </FieldDescription>
              </FieldContent>
              <Switch id="switch-card" />
            </Field>
          </FieldLabel>
        </div>
      </Example>
    </ComponentPage>
  );
}
