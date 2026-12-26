import { ComponentPage, Example } from "@/components/example";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { FieldSlider } from "@/examples/field/field-slider";

const months = [
  { label: "MM", value: null },
  { label: "01", value: "01" },
  { label: "02", value: "02" },
  { label: "03", value: "03" },
  { label: "04", value: "04" },
  { label: "05", value: "05" },
  { label: "06", value: "06" },
  { label: "07", value: "07" },
  { label: "08", value: "08" },
  { label: "09", value: "09" },
  { label: "10", value: "10" },
  { label: "11", value: "11" },
  { label: "12", value: "12" },
];

const years = [
  { label: "YYYY", value: null },
  { label: "2024", value: "2024" },
  { label: "2025", value: "2025" },
  { label: "2026", value: "2026" },
  { label: "2027", value: "2027" },
  { label: "2028", value: "2028" },
  { label: "2029", value: "2029" },
];

const departments = [
  { label: "Choose department", value: null },
  { label: "Engineering", value: "engineering" },
  { label: "Design", value: "design" },
  { label: "Marketing", value: "marketing" },
  { label: "Sales", value: "sales" },
  { label: "Customer Support", value: "support" },
  { label: "Human Resources", value: "hr" },
  { label: "Finance", value: "finance" },
  { label: "Operations", value: "operations" },
];

export default function FieldPage() {
  return (
    <ComponentPage slug="field">
      <Example name="Demo" docs="field-demo">
        <div className="w-full max-w-md">
          <form>
            <FieldGroup>
              <FieldSet>
                <FieldLegend>Payment Method</FieldLegend>
                <FieldDescription>All transactions are secure and encrypted</FieldDescription>
                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="checkout-7j9-card-name-43j">Name on Card</FieldLabel>
                    <Input id="checkout-7j9-card-name-43j" placeholder="Evil Rabbit" required />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="checkout-7j9-card-number-uw1">Card Number</FieldLabel>
                    <Input
                      id="checkout-7j9-card-number-uw1"
                      placeholder="1234 5678 9012 3456"
                      required
                    />
                    <FieldDescription>Enter your 16-digit card number</FieldDescription>
                  </Field>
                  <div className="grid grid-cols-3 gap-4">
                    <Field>
                      <FieldLabel htmlFor="checkout-exp-month-ts6">Month</FieldLabel>
                      <Select items={months}>
                        <SelectTrigger id="checkout-exp-month-ts6">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            {months.map((item) => (
                              <SelectItem key={item.value} value={item.value}>
                                {item.label}
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="checkout-7j9-exp-year-f59">Year</FieldLabel>
                      <Select items={years}>
                        <SelectTrigger id="checkout-7j9-exp-year-f59">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            {years.map((item) => (
                              <SelectItem key={item.value} value={item.value}>
                                {item.label}
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="checkout-7j9-cvv">CVV</FieldLabel>
                      <Input id="checkout-7j9-cvv" placeholder="123" required />
                    </Field>
                  </div>
                </FieldGroup>
              </FieldSet>
              <FieldSeparator />
              <FieldSet>
                <FieldLegend>Billing Address</FieldLegend>
                <FieldDescription>
                  The billing address associated with your payment method
                </FieldDescription>
                <FieldGroup>
                  <Field orientation="horizontal">
                    <Checkbox id="checkout-7j9-same-as-shipping-wgm" defaultChecked />
                    <FieldLabel htmlFor="checkout-7j9-same-as-shipping-wgm" className="font-normal">
                      Same as shipping address
                    </FieldLabel>
                  </Field>
                </FieldGroup>
              </FieldSet>
              <FieldSet>
                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="checkout-7j9-optional-comments">Comments</FieldLabel>
                    <Textarea
                      id="checkout-7j9-optional-comments"
                      placeholder="Add any additional comments"
                      className="resize-none"
                    />
                  </Field>
                </FieldGroup>
              </FieldSet>
              <Field orientation="horizontal">
                <Button type="submit">Submit</Button>
                <Button variant="outline" type="button">
                  Cancel
                </Button>
              </Field>
            </FieldGroup>
          </form>
        </div>
      </Example>
      <Example name="Input" docs="field-input">
        <FieldSet className="w-full max-w-xs">
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="username">Username</FieldLabel>
              <Input id="username" type="text" placeholder="Max Leiter" />
              <FieldDescription>Choose a unique username for your account.</FieldDescription>
            </Field>
            <Field>
              <FieldLabel htmlFor="password">Password</FieldLabel>
              <FieldDescription>Must be at least 8 characters long.</FieldDescription>
              <Input id="password" type="password" placeholder="••••••••" />
            </Field>
          </FieldGroup>
        </FieldSet>
      </Example>
      <Example name="Textarea" docs="field-textarea">
        <FieldSet className="w-full max-w-xs">
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="feedback">Feedback</FieldLabel>
              <Textarea id="feedback" placeholder="Your feedback helps us improve..." rows={4} />
              <FieldDescription>Share your thoughts about our service.</FieldDescription>
            </Field>
          </FieldGroup>
        </FieldSet>
      </Example>
      <Example name="Select" docs="field-select">
        <Field className="w-full max-w-xs">
          <FieldLabel>Department</FieldLabel>
          <Select items={departments}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {departments.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
          <FieldDescription>Select your department or area of work.</FieldDescription>
        </Field>
      </Example>
      <Example name="Slider" docs="field-slider">
        <FieldSlider />
      </Example>
      <Example name="Fieldset" docs="field-fieldset">
        <FieldSet className="w-full max-w-sm">
          <FieldLegend>Address Information</FieldLegend>
          <FieldDescription>We need your address to deliver your order.</FieldDescription>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="street">Street Address</FieldLabel>
              <Input id="street" type="text" placeholder="123 Main St" />
            </Field>
            <div className="grid grid-cols-2 gap-4">
              <Field>
                <FieldLabel htmlFor="city">City</FieldLabel>
                <Input id="city" type="text" placeholder="New York" />
              </Field>
              <Field>
                <FieldLabel htmlFor="zip">Postal Code</FieldLabel>
                <Input id="zip" type="text" placeholder="90502" />
              </Field>
            </div>
          </FieldGroup>
        </FieldSet>
      </Example>
      <Example name="Checkbox" docs="field-checkbox">
        <FieldGroup className="w-full max-w-xs">
          <FieldSet>
            <FieldLegend variant="label">Show these items on the desktop</FieldLegend>
            <FieldDescription>Select the items you want to show on the desktop.</FieldDescription>
            <FieldGroup className="gap-3">
              <Field orientation="horizontal">
                <Checkbox id="finder-pref-9k2-hard-disks-ljj" />
                <FieldLabel
                  htmlFor="finder-pref-9k2-hard-disks-ljj"
                  className="font-normal"
                  defaultChecked
                >
                  Hard disks
                </FieldLabel>
              </Field>
              <Field orientation="horizontal">
                <Checkbox id="finder-pref-9k2-external-disks-1yg" />
                <FieldLabel htmlFor="finder-pref-9k2-external-disks-1yg" className="font-normal">
                  External disks
                </FieldLabel>
              </Field>
              <Field orientation="horizontal">
                <Checkbox id="finder-pref-9k2-cds-dvds-fzt" />
                <FieldLabel htmlFor="finder-pref-9k2-cds-dvds-fzt" className="font-normal">
                  CDs, DVDs, and iPods
                </FieldLabel>
              </Field>
              <Field orientation="horizontal">
                <Checkbox id="finder-pref-9k2-connected-servers-6l2" />
                <FieldLabel htmlFor="finder-pref-9k2-connected-servers-6l2" className="font-normal">
                  Connected servers
                </FieldLabel>
              </Field>
            </FieldGroup>
          </FieldSet>
          <FieldSeparator />
          <Field orientation="horizontal">
            <Checkbox id="finder-pref-9k2-sync-folders-nep" defaultChecked />
            <FieldContent>
              <FieldLabel htmlFor="finder-pref-9k2-sync-folders-nep">
                Sync Desktop & Documents folders
              </FieldLabel>
              <FieldDescription>
                Your Desktop & Documents folders are being synced with iCloud Drive. You can access
                them from other devices.
              </FieldDescription>
            </FieldContent>
          </Field>
        </FieldGroup>
      </Example>
      <Example name="Radio" docs="field-radio">
        <FieldSet className="w-full max-w-xs">
          <FieldLegend variant="label">Subscription Plan</FieldLegend>
          <FieldDescription>Yearly and lifetime plans offer significant savings.</FieldDescription>
          <RadioGroup defaultValue="monthly">
            <Field orientation="horizontal">
              <RadioGroupItem value="monthly" id="plan-monthly" />
              <FieldLabel htmlFor="plan-monthly" className="font-normal">
                Monthly ($9.99/month)
              </FieldLabel>
            </Field>
            <Field orientation="horizontal">
              <RadioGroupItem value="yearly" id="plan-yearly" />
              <FieldLabel htmlFor="plan-yearly" className="font-normal">
                Yearly ($99.99/year)
              </FieldLabel>
            </Field>
            <Field orientation="horizontal">
              <RadioGroupItem value="lifetime" id="plan-lifetime" />
              <FieldLabel htmlFor="plan-lifetime" className="font-normal">
                Lifetime ($299.99)
              </FieldLabel>
            </Field>
          </RadioGroup>
        </FieldSet>
      </Example>
      <Example name="Switch" docs="field-switch">
        <Field orientation="horizontal" className="w-fit">
          <FieldLabel htmlFor="2fa">Multi-factor authentication</FieldLabel>
          <Switch id="2fa" />
        </Field>
      </Example>
      <Example name="Choice Card" docs="field-choice-card">
        <FieldGroup className="w-full max-w-xs">
          <FieldSet>
            <FieldLegend variant="label">Compute Environment</FieldLegend>
            <FieldDescription>Select the compute environment for your cluster.</FieldDescription>
            <RadioGroup defaultValue="kubernetes">
              <FieldLabel htmlFor="kubernetes-r2h">
                <Field orientation="horizontal">
                  <FieldContent>
                    <FieldTitle>Kubernetes</FieldTitle>
                    <FieldDescription>Run GPU workloads on a K8s cluster.</FieldDescription>
                  </FieldContent>
                  <RadioGroupItem value="kubernetes" id="kubernetes-r2h" />
                </Field>
              </FieldLabel>
              <FieldLabel htmlFor="vm-z4k">
                <Field orientation="horizontal">
                  <FieldContent>
                    <FieldTitle>Virtual Machine</FieldTitle>
                    <FieldDescription>Access a cluster to run GPU workloads.</FieldDescription>
                  </FieldContent>
                  <RadioGroupItem value="vm" id="vm-z4k" />
                </Field>
              </FieldLabel>
            </RadioGroup>
          </FieldSet>
        </FieldGroup>
      </Example>
      <Example name="Field Group" docs="field-group">
        <FieldGroup className="w-full max-w-xs">
          <FieldSet>
            <FieldLabel>Responses</FieldLabel>
            <FieldDescription>
              Get notified when ChatGPT responds to requests that take time, like research or image
              generation.
            </FieldDescription>
            <FieldGroup data-slot="checkbox-group">
              <Field orientation="horizontal">
                <Checkbox id="push" defaultChecked disabled />
                <FieldLabel htmlFor="push" className="font-normal">
                  Push notifications
                </FieldLabel>
              </Field>
            </FieldGroup>
          </FieldSet>
          <FieldSeparator />
          <FieldSet>
            <FieldLabel>Tasks</FieldLabel>
            <FieldDescription>
              Get notified when tasks you&apos;ve created have updates. <a href="#">Manage tasks</a>
            </FieldDescription>
            <FieldGroup data-slot="checkbox-group">
              <Field orientation="horizontal">
                <Checkbox id="push-tasks" />
                <FieldLabel htmlFor="push-tasks" className="font-normal">
                  Push notifications
                </FieldLabel>
              </Field>
              <Field orientation="horizontal">
                <Checkbox id="email-tasks" />
                <FieldLabel htmlFor="email-tasks" className="font-normal">
                  Email notifications
                </FieldLabel>
              </Field>
            </FieldGroup>
          </FieldSet>
        </FieldGroup>
      </Example>
      <Example name="Responsive Layout" docs="field-responsive">
        <div className="w-full max-w-lg">
          <form>
            <FieldSet>
              <FieldLegend>Profile</FieldLegend>
              <FieldDescription>Fill in your profile information.</FieldDescription>
              <FieldGroup>
                <Field orientation="responsive">
                  <FieldContent>
                    <FieldLabel htmlFor="name">Name</FieldLabel>
                    <FieldDescription>Provide your full name for identification</FieldDescription>
                  </FieldContent>
                  <Input id="name" placeholder="Evil Rabbit" required />
                </Field>
                <Field orientation="responsive">
                  <Button type="submit">Submit</Button>
                  <Button type="button" variant="outline">
                    Cancel
                  </Button>
                </Field>
              </FieldGroup>
            </FieldSet>
          </form>
        </div>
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
      <Example name="Hint" noCounterpart="shadcn/ui's Field has no hint beside the label." />
      <Example name="Size" noCounterpart="shadcn/ui's Field has one size, Nuxt UI's md." />
    </ComponentPage>
  );
}
