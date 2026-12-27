<script setup lang="ts">
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

const months = [
  { label: "MM", value: null },
  ...["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12"].map((month) => ({
    label: month,
    value: month,
  })),
];
const years = [
  { label: "YYYY", value: null },
  ...["2024", "2025", "2026", "2027", "2028", "2029"].map((year) => ({ label: year, value: year })),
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

// Reka UI drops a default value of null, so the "no choice" item needs a model to be checked.
const month = ref<string | null>(null);
const year = ref<string | null>(null);
const department = ref<string | null>(null);

const priceRange = ref([200, 800]);

const plans = [
  { label: "Monthly ($9.99/month)", value: "monthly" },
  { label: "Yearly ($99.99/year)", value: "yearly" },
  { label: "Lifetime ($299.99)", value: "lifetime" },
];
const environments = [
  {
    label: "Kubernetes",
    description: "Run GPU workloads on a K8s cluster.",
    value: "kubernetes",
  },
  { label: "Virtual Machine", description: "Access a cluster to run GPU workloads.", value: "vm" },
];
</script>

<template>
  <ParityPage slug="field">
    <ParityExample name="Demo" docs="field-demo">
      <div class="w-full max-w-md">
        <form>
          <div class="flex w-full flex-col gap-6">
            <fieldset class="flex flex-col gap-6">
              <legend class="mb-3 text-base font-medium">Payment Method</legend>
              <p class="-mt-1.5 text-sm leading-normal text-muted">
                All transactions are secure and encrypted
              </p>
              <div class="flex w-full flex-col gap-6">
                <UFormField label="Name on Card">
                  <UInput placeholder="Evil Rabbit" required />
                </UFormField>
                <UFormField label="Card Number" help="Enter your 16-digit card number">
                  <UInput placeholder="1234 5678 9012 3456" required />
                </UFormField>
                <div class="grid grid-cols-3 gap-4">
                  <UFormField label="Month">
                    <USelect v-model="month" :items="months" placeholder="MM" />
                  </UFormField>
                  <UFormField label="Year">
                    <USelect v-model="year" :items="years" placeholder="YYYY" />
                  </UFormField>
                  <UFormField label="CVV">
                    <UInput placeholder="123" required />
                  </UFormField>
                </div>
              </div>
            </fieldset>
            <div class="relative -my-2 h-5">
              <USeparator class="absolute inset-x-0 top-1/2" />
            </div>
            <fieldset class="flex flex-col gap-6">
              <legend class="mb-3 text-base font-medium">Billing Address</legend>
              <p class="-mt-1.5 text-sm leading-normal text-muted">
                The billing address associated with your payment method
              </p>
              <UCheckbox
                label="Same as shipping address"
                :default-value="true"
                :ui="{ label: 'font-normal' }"
              />
            </fieldset>
            <UFormField label="Comments">
              <UTextarea placeholder="Add any additional comments" :ui="{ base: 'resize-none' }" />
            </UFormField>
            <div class="flex items-center gap-3">
              <UButton type="submit" label="Submit" />
              <UButton color="neutral" variant="outline" label="Cancel" />
            </div>
          </div>
        </form>
      </div>
    </ParityExample>
    <ParityExample name="Input" docs="field-input">
      <div class="flex w-full max-w-xs flex-col gap-6">
        <UFormField label="Username" help="Choose a unique username for your account.">
          <UInput placeholder="Max Leiter" />
        </UFormField>
        <UFormField label="Password" description="Must be at least 8 characters long.">
          <UInput type="password" placeholder="••••••••" />
        </UFormField>
      </div>
    </ParityExample>
    <ParityExample name="Textarea" docs="field-textarea">
      <UFormField
        class="w-full max-w-xs"
        label="Feedback"
        help="Share your thoughts about our service."
      >
        <UTextarea placeholder="Your feedback helps us improve..." :rows="4" />
      </UFormField>
    </ParityExample>
    <ParityExample name="Select" docs="field-select">
      <UFormField
        class="w-full max-w-xs"
        label="Department"
        help="Select your department or area of work."
      >
        <USelect v-model="department" :items="departments" placeholder="Choose department" />
      </UFormField>
    </ParityExample>
    <ParityExample name="Slider" docs="field-slider">
      <UFormField class="w-full max-w-xs" label="Price Range">
        <template #description>
          Set your budget range ($<span class="font-medium tabular-nums">{{ priceRange[0] }}</span>
          - <span class="font-medium tabular-nums">{{ priceRange[1] }}</span
          >).
        </template>
        <USlider
          v-model="priceRange"
          :max="1000"
          :min="0"
          :step="10"
          class="mt-2 w-full"
          aria-label="Price Range"
        />
      </UFormField>
    </ParityExample>
    <ParityExample name="Fieldset" docs="field-fieldset">
      <fieldset class="flex w-full max-w-sm flex-col gap-6">
        <legend class="mb-3 text-base font-medium">Address Information</legend>
        <p class="-mt-1.5 text-sm leading-normal text-muted">
          We need your address to deliver your order.
        </p>
        <div class="flex w-full flex-col gap-6">
          <UFormField label="Street Address">
            <UInput placeholder="123 Main St" />
          </UFormField>
          <div class="grid grid-cols-2 gap-4">
            <UFormField label="City">
              <UInput placeholder="New York" />
            </UFormField>
            <UFormField label="Postal Code">
              <UInput placeholder="90502" />
            </UFormField>
          </div>
        </div>
      </fieldset>
    </ParityExample>
    <ParityExample name="Checkbox" docs="field-checkbox">
      <div class="flex w-full max-w-xs flex-col gap-6">
        <fieldset class="flex flex-col gap-6">
          <legend class="mb-3 text-sm font-medium">Show these items on the desktop</legend>
          <p class="-mt-1 text-sm leading-normal text-muted">
            Select the items you want to show on the desktop.
          </p>
          <div class="flex w-full flex-col gap-3">
            <UCheckbox label="Hard disks" :ui="{ label: 'font-normal' }" />
            <UCheckbox label="External disks" :ui="{ label: 'font-normal' }" />
            <UCheckbox label="CDs, DVDs, and iPods" :ui="{ label: 'font-normal' }" />
            <UCheckbox label="Connected servers" :ui="{ label: 'font-normal' }" />
          </div>
        </fieldset>
        <div class="relative -my-2 h-5">
          <USeparator class="absolute inset-x-0 top-1/2" />
        </div>
        <UCheckbox
          :default-value="true"
          label="Sync Desktop & Documents folders"
          description="Your Desktop & Documents folders are being synced with iCloud Drive. You can access them from other devices."
        />
      </div>
    </ParityExample>
    <ParityExample name="Radio" docs="field-radio">
      <fieldset class="flex w-full max-w-xs flex-col gap-3">
        <legend class="mb-3 text-sm font-medium">Subscription Plan</legend>
        <p class="-mt-1 text-sm leading-normal text-muted">
          Yearly and lifetime plans offer significant savings.
        </p>
        <URadioGroup default-value="monthly" :items="plans" :ui="{ label: 'font-normal' }" />
      </fieldset>
    </ParityExample>
    <ParityExample name="Switch" docs="field-switch">
      <UFormField class="w-fit" orientation="horizontal" label="Multi-factor authentication">
        <USwitch />
      </UFormField>
    </ParityExample>
    <ParityExample name="Choice Card" docs="field-choice-card">
      <fieldset class="flex w-full max-w-xs flex-col gap-3">
        <legend class="mb-3 text-sm font-medium">Compute Environment</legend>
        <p class="-mt-1 text-sm leading-normal text-muted">
          Select the compute environment for your cluster.
        </p>
        <URadioGroup
          default-value="kubernetes"
          variant="card"
          indicator="end"
          :items="environments"
        />
      </fieldset>
    </ParityExample>
    <ParityExample name="Field Group" docs="field-group">
      <div class="flex w-full max-w-xs flex-col gap-6">
        <fieldset class="flex flex-col gap-3">
          <legend class="mb-3 text-sm leading-snug font-medium">Responses</legend>
          <p class="-mt-1 text-sm leading-normal text-muted">
            Get notified when ChatGPT responds to requests that take time, like research or image
            generation.
          </p>
          <UCheckbox
            :default-value="true"
            disabled
            label="Push notifications"
            :ui="{ label: 'font-normal' }"
          />
        </fieldset>
        <div class="relative -my-2 h-5">
          <USeparator class="absolute inset-x-0 top-1/2" />
        </div>
        <fieldset class="flex flex-col gap-3">
          <legend class="mb-3 text-sm leading-snug font-medium">Tasks</legend>
          <p class="-mt-1 text-sm leading-normal text-muted">
            Get notified when tasks you've created have updates.
            <a href="#" class="underline underline-offset-4 hover:text-primary">Manage tasks</a>
          </p>
          <UCheckbox label="Push notifications" :ui="{ label: 'font-normal' }" />
          <UCheckbox label="Email notifications" :ui="{ label: 'font-normal' }" />
        </fieldset>
      </div>
    </ParityExample>
    <ParityExample name="Responsive Layout" docs="field-responsive">
      <div class="w-full max-w-lg">
        <form>
          <fieldset class="flex flex-col gap-6">
            <legend class="mb-3 text-base font-medium">Profile</legend>
            <p class="-mt-1.5 text-sm leading-normal text-muted">
              Fill in your profile information.
            </p>
            <div class="@container flex w-full flex-col gap-6">
              <UFormField
                orientation="horizontal"
                label="Name"
                description="Provide your full name for identification"
              >
                <UInput placeholder="Evil Rabbit" required />
              </UFormField>
              <div class="flex flex-col gap-3 @md:flex-row @md:items-center">
                <UButton type="submit" label="Submit" />
                <UButton color="neutral" variant="outline" label="Cancel" />
              </div>
            </div>
          </fieldset>
        </form>
      </div>
    </ParityExample>
    <ParityExample name="Invalid">
      <div class="flex w-full max-w-xs flex-col gap-6">
        <UFormField label="Email" error="Enter a valid email address.">
          <UInput default-value="m@example" />
        </UFormField>
        <UFormField label="Password" description="Must be at least 8 characters long." error>
          <UInput type="password" default-value="secret" />
        </UFormField>
      </div>
    </ParityExample>
    <ParityExample name="Disabled">
      <UFormField class="max-w-xs" label="Email" help="Your team manages this address.">
        <UInput placeholder="m@example.com" disabled />
      </UFormField>
    </ParityExample>
    <ParityExample name="Hint" no-counterpart="shadcn/ui's Field has no hint beside the label.">
      <UFormField class="max-w-xs" label="Email" hint="Work address">
        <UInput placeholder="m@example.com" />
      </UFormField>
    </ParityExample>
    <ParityExample name="Size" no-counterpart="shadcn/ui's Field has one size, Nuxt UI's md.">
      <div class="flex w-full max-w-xs flex-col gap-6">
        <UFormField v-for="size in sizes" :key="size" :size="size" :label="size" help="Help">
          <UInput :placeholder="size" />
        </UFormField>
      </div>
    </ParityExample>
  </ParityPage>
</template>
