import { ComponentPage, Example } from "@/components/example";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from "@/components/ui/field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const densities = [
  {
    value: "default",
    label: "Default",
    description: "Standard spacing for most use cases.",
  },
  { value: "comfortable", label: "Comfortable", description: "More space between elements." },
  { value: "compact", label: "Compact", description: "Minimal spacing for dense layouts." },
];

const plans = [
  { value: "plus", label: "Plus", description: "For individuals and small teams." },
  { value: "pro", label: "Pro", description: "For growing businesses." },
  { value: "enterprise", label: "Enterprise", description: "For large teams and enterprises." },
];

export default function RadioGroupPage() {
  return (
    <ComponentPage slug="radio-group">
      <Example name="Default">
        <RadioGroup defaultValue="comfortable">
          {densities.map(({ value, label }) => (
            <Field key={value} orientation="horizontal">
              <RadioGroupItem value={value} id={`default-${value}`} />
              <FieldLabel htmlFor={`default-${value}`}>{label}</FieldLabel>
            </Field>
          ))}
        </RadioGroup>
      </Example>
      <Example name="Description">
        <RadioGroup defaultValue="comfortable">
          {densities.map(({ value, label, description }) => (
            <Field key={value} orientation="horizontal">
              <RadioGroupItem value={value} id={`description-${value}`} />
              <FieldContent>
                <FieldLabel htmlFor={`description-${value}`}>{label}</FieldLabel>
                <FieldDescription>{description}</FieldDescription>
              </FieldContent>
            </Field>
          ))}
        </RadioGroup>
      </Example>
      <Example name="Fieldset">
        <FieldSet>
          <FieldLegend variant="label">Subscription Plan</FieldLegend>
          <RadioGroup defaultValue="plus">
            {plans.map(({ value, label }) => (
              <Field key={value} orientation="horizontal">
                <RadioGroupItem value={value} id={`fieldset-${value}`} />
                <FieldLabel htmlFor={`fieldset-${value}`}>{label}</FieldLabel>
              </Field>
            ))}
          </RadioGroup>
        </FieldSet>
      </Example>
      <Example name="Choice Card">
        <div className="w-full max-w-sm">
          <RadioGroup defaultValue="plus">
            {plans.map(({ value, label, description }) => (
              <FieldLabel key={value} htmlFor={`card-${value}`}>
                <Field orientation="horizontal">
                  <FieldContent>
                    <FieldTitle>{label}</FieldTitle>
                    <FieldDescription>{description}</FieldDescription>
                  </FieldContent>
                  <RadioGroupItem value={value} id={`card-${value}`} />
                </Field>
              </FieldLabel>
            ))}
          </RadioGroup>
        </div>
      </Example>
      <Example name="Invalid">
        <RadioGroup defaultValue="comfortable">
          {densities.map(({ value, label }) => (
            <Field key={value} orientation="horizontal" data-invalid>
              <RadioGroupItem value={value} id={`invalid-${value}`} aria-invalid />
              <FieldLabel htmlFor={`invalid-${value}`}>{label}</FieldLabel>
            </Field>
          ))}
        </RadioGroup>
      </Example>
      <Example name="Disabled">
        <RadioGroup defaultValue="comfortable" disabled>
          {densities.map(({ value, label }) => (
            <Field key={value} orientation="horizontal" data-disabled>
              <RadioGroupItem value={value} id={`disabled-${value}`} />
              <FieldLabel htmlFor={`disabled-${value}`}>{label}</FieldLabel>
            </Field>
          ))}
        </RadioGroup>
      </Example>
      <Example name="Disabled Item">
        <RadioGroup defaultValue="comfortable">
          {densities.map(({ value, label }) => (
            <Field
              key={value}
              orientation="horizontal"
              data-disabled={value === "default" || undefined}
            >
              <RadioGroupItem
                value={value}
                id={`disabled-item-${value}`}
                disabled={value === "default"}
              />
              <FieldLabel htmlFor={`disabled-item-${value}`}>{label}</FieldLabel>
            </Field>
          ))}
        </RadioGroup>
      </Example>
    </ComponentPage>
  );
}
