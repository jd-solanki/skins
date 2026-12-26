import { ComponentPage, Example } from "@/components/example";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { CheckboxInTable } from "@/examples/checkbox/table";

export default function CheckboxPage() {
  return (
    <ComponentPage slug="checkbox">
      <Example name="Demo" docs="checkbox-demo">
        <FieldGroup className="max-w-sm">
          <Field orientation="horizontal">
            <Checkbox id="terms-checkbox" name="terms-checkbox" />
            <Label htmlFor="terms-checkbox">Accept terms and conditions</Label>
          </Field>
          <Field orientation="horizontal">
            <Checkbox id="terms-checkbox-2" name="terms-checkbox-2" defaultChecked />
            <FieldContent>
              <FieldLabel htmlFor="terms-checkbox-2">Accept terms and conditions</FieldLabel>
              <FieldDescription>
                By clicking this checkbox, you agree to the terms.
              </FieldDescription>
            </FieldContent>
          </Field>
          <Field orientation="horizontal" data-disabled>
            <Checkbox id="toggle-checkbox" name="toggle-checkbox" disabled />
            <FieldLabel htmlFor="toggle-checkbox">Enable notifications</FieldLabel>
          </Field>
          <FieldLabel>
            <Field orientation="horizontal">
              <Checkbox id="toggle-checkbox-2" name="toggle-checkbox-2" />
              <FieldContent>
                <FieldTitle>Enable notifications</FieldTitle>
                <FieldDescription>
                  You can enable or disable notifications at any time.
                </FieldDescription>
              </FieldContent>
            </Field>
          </FieldLabel>
        </FieldGroup>
      </Example>
      <Example name="Invalid State" docs="checkbox-invalid">
        <FieldGroup className="mx-auto w-56">
          <Field orientation="horizontal" data-invalid>
            <Checkbox id="terms-checkbox-invalid" name="terms-checkbox-invalid" aria-invalid />
            <FieldLabel htmlFor="terms-checkbox-invalid">Accept terms and conditions</FieldLabel>
          </Field>
        </FieldGroup>
      </Example>
      <Example name="Basic" docs="checkbox-basic">
        <FieldGroup className="mx-auto w-56">
          <Field orientation="horizontal">
            <Checkbox id="terms-checkbox-basic" name="terms-checkbox-basic" />
            <FieldLabel htmlFor="terms-checkbox-basic">Accept terms and conditions</FieldLabel>
          </Field>
        </FieldGroup>
      </Example>
      <Example name="Description" docs="checkbox-description">
        <FieldGroup className="mx-auto w-72">
          <Field orientation="horizontal">
            <Checkbox id="terms-checkbox-desc" name="terms-checkbox-desc" defaultChecked />
            <FieldContent>
              <FieldLabel htmlFor="terms-checkbox-desc">Accept terms and conditions</FieldLabel>
              <FieldDescription>
                By clicking this checkbox, you agree to the terms and conditions.
              </FieldDescription>
            </FieldContent>
          </Field>
        </FieldGroup>
      </Example>
      <Example name="Disabled" docs="checkbox-disabled">
        <FieldGroup className="mx-auto w-56">
          <Field orientation="horizontal" data-disabled>
            <Checkbox id="toggle-checkbox-disabled" name="toggle-checkbox-disabled" disabled />
            <FieldLabel htmlFor="toggle-checkbox-disabled">Enable notifications</FieldLabel>
          </Field>
        </FieldGroup>
      </Example>
      <Example name="Group" docs="checkbox-group">
        <FieldSet>
          <FieldLegend variant="label">Show these items on the desktop:</FieldLegend>
          <FieldDescription>Select the items you want to show on the desktop.</FieldDescription>
          <FieldGroup className="gap-3">
            <Field orientation="horizontal">
              <Checkbox
                id="finder-pref-9k2-hard-disks-ljj-checkbox"
                name="finder-pref-9k2-hard-disks-ljj-checkbox"
                defaultChecked
              />
              <FieldLabel htmlFor="finder-pref-9k2-hard-disks-ljj-checkbox" className="font-normal">
                Hard disks
              </FieldLabel>
            </Field>
            <Field orientation="horizontal">
              <Checkbox
                id="finder-pref-9k2-external-disks-1yg-checkbox"
                name="finder-pref-9k2-external-disks-1yg-checkbox"
                defaultChecked
              />
              <FieldLabel
                htmlFor="finder-pref-9k2-external-disks-1yg-checkbox"
                className="font-normal"
              >
                External disks
              </FieldLabel>
            </Field>
            <Field orientation="horizontal">
              <Checkbox
                id="finder-pref-9k2-cds-dvds-fzt-checkbox"
                name="finder-pref-9k2-cds-dvds-fzt-checkbox"
              />
              <FieldLabel htmlFor="finder-pref-9k2-cds-dvds-fzt-checkbox" className="font-normal">
                CDs, DVDs, and iPods
              </FieldLabel>
            </Field>
            <Field orientation="horizontal">
              <Checkbox
                id="finder-pref-9k2-connected-servers-6l2-checkbox"
                name="finder-pref-9k2-connected-servers-6l2-checkbox"
              />
              <FieldLabel
                htmlFor="finder-pref-9k2-connected-servers-6l2-checkbox"
                className="font-normal"
              >
                Connected servers
              </FieldLabel>
            </Field>
          </FieldGroup>
        </FieldSet>
      </Example>
      <Example name="Table" docs="checkbox-table">
        <CheckboxInTable />
      </Example>
      <Example name="Checked Choice Card">
        <div className="w-full max-w-sm">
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
      <Example name="Invalid Checked">
        <div className="w-72">
          <Field orientation="horizontal" data-invalid>
            <Checkbox id="checkbox-invalid-checked" aria-invalid defaultChecked />
            <FieldLabel htmlFor="checkbox-invalid-checked">Enable notifications</FieldLabel>
          </Field>
        </div>
      </Example>
      <Example name="Disabled Checked">
        <div className="w-72">
          <Field orientation="horizontal" data-disabled>
            <Checkbox id="checkbox-disabled-checked" disabled defaultChecked />
            <FieldLabel htmlFor="checkbox-disabled-checked">Share across devices</FieldLabel>
          </Field>
        </div>
      </Example>
    </ComponentPage>
  );
}
