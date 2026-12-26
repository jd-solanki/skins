import { ComponentPage, Example } from "@/components/example";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldTitle,
} from "@/components/ui/field";

export default function CheckboxPage() {
  return (
    <ComponentPage slug="checkbox">
      <Example name="Default">
        <Checkbox aria-label="Accept terms and conditions" />
      </Example>
      <Example name="Checked">
        <Checkbox defaultChecked aria-label="Accept terms and conditions" />
      </Example>
      <Example name="With Label">
        <div className="w-72">
          <Field orientation="horizontal">
            <Checkbox id="checkbox-label" />
            <FieldLabel htmlFor="checkbox-label">Accept terms and conditions</FieldLabel>
          </Field>
        </div>
      </Example>
      <Example name="Description">
        <div className="w-72">
          <Field orientation="horizontal">
            <Checkbox id="checkbox-description" defaultChecked />
            <FieldContent>
              <FieldLabel htmlFor="checkbox-description">Accept terms and conditions</FieldLabel>
              <FieldDescription>
                By clicking this checkbox, you agree to the terms and conditions.
              </FieldDescription>
            </FieldContent>
          </Field>
        </div>
      </Example>
      <Example name="Choice Card">
        <div className="flex w-full max-w-sm flex-col gap-3">
          <FieldLabel>
            <Field orientation="horizontal">
              <Checkbox />
              <FieldContent>
                <FieldTitle>Enable notifications</FieldTitle>
                <FieldDescription>
                  You can enable or disable notifications at any time.
                </FieldDescription>
              </FieldContent>
            </Field>
          </FieldLabel>
          <FieldLabel>
            <Field orientation="horizontal">
              <Checkbox defaultChecked />
              <FieldContent>
                <FieldTitle>Share across devices</FieldTitle>
                <FieldDescription>Focus is shared across devices.</FieldDescription>
              </FieldContent>
            </Field>
          </FieldLabel>
        </div>
      </Example>
      <Example name="Invalid">
        <div className="flex w-72 flex-col gap-3">
          <Field orientation="horizontal" data-invalid>
            <Checkbox id="checkbox-invalid" aria-invalid />
            <FieldLabel htmlFor="checkbox-invalid">Accept terms and conditions</FieldLabel>
          </Field>
          <Field orientation="horizontal" data-invalid>
            <Checkbox id="checkbox-invalid-checked" aria-invalid defaultChecked />
            <FieldLabel htmlFor="checkbox-invalid-checked">Enable notifications</FieldLabel>
          </Field>
        </div>
      </Example>
      <Example name="Disabled">
        <div className="flex w-72 flex-col gap-3">
          <Field orientation="horizontal" data-disabled>
            <Checkbox id="checkbox-disabled" disabled />
            <FieldLabel htmlFor="checkbox-disabled">Enable notifications</FieldLabel>
          </Field>
          <Field orientation="horizontal" data-disabled>
            <Checkbox id="checkbox-disabled-checked" disabled defaultChecked />
            <FieldLabel htmlFor="checkbox-disabled-checked">Share across devices</FieldLabel>
          </Field>
        </div>
      </Example>
    </ComponentPage>
  );
}
