<script setup lang="ts">
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
const countries = [
  { label: "United States", value: "us" },
  { label: "United Kingdom", value: "uk" },
  { label: "Canada", value: "ca" },
];
</script>

<template>
  <ComponentPage slug="input">
    <Example name="Demo" docs="input-demo">
      <UFormField label="API Key" help="Your API key is encrypted and stored securely.">
        <UInput type="password" placeholder="sk-..." />
      </UFormField>
    </Example>
    <Example name="Basic" docs="input-basic">
      <UInput placeholder="Enter text" />
    </Example>
    <Example name="Field" docs="input-field">
      <UFormField label="Username" help="Choose a unique username for your account.">
        <UInput placeholder="Enter your username" />
      </UFormField>
    </Example>
    <Example name="Field Group" docs="input-fieldgroup">
      <div class="flex w-full flex-col gap-6">
        <UFormField label="Name">
          <UInput placeholder="Jordan Lee" />
        </UFormField>
        <UFormField label="Email" help="We'll send updates to this address.">
          <UInput type="email" placeholder="name@example.com" />
        </UFormField>
        <div class="flex items-center gap-3">
          <UButton type="reset" color="neutral" variant="outline" label="Reset" />
          <UButton type="submit" label="Submit" />
        </div>
      </div>
    </Example>
    <Example name="Disabled" docs="input-disabled">
      <UFormField label="Email" help="This field is currently disabled.">
        <UInput type="email" placeholder="Email" disabled />
      </UFormField>
    </Example>
    <Example name="Invalid" docs="input-invalid">
      <UFormField label="Invalid Input" help="This field contains validation errors." error>
        <UInput placeholder="Error" />
      </UFormField>
    </Example>
    <Example name="File" docs="input-file">
      <UFormField label="Picture" help="Select a picture to upload.">
        <UInput type="file" />
      </UFormField>
    </Example>
    <Example name="Inline" docs="input-inline">
      <div class="flex w-full items-center gap-3">
        <UInput type="search" placeholder="Search..." />
        <UButton label="Search" />
      </div>
    </Example>
    <Example name="Grid" docs="input-grid">
      <div class="grid w-full max-w-sm grid-cols-2 gap-6">
        <UFormField label="First Name">
          <UInput placeholder="Jordan" />
        </UFormField>
        <UFormField label="Last Name">
          <UInput placeholder="Lee" />
        </UFormField>
      </div>
    </Example>
    <Example name="Required" docs="input-required">
      <UFormField label="Required Field" help="This field must be filled out." required>
        <UInput placeholder="This field is required" required />
      </UFormField>
    </Example>
    <Example name="Badge" docs="input-badge">
      <UFormField>
        <template #label>
          Webhook URL
          <UBadge color="neutral" variant="soft" class="ml-auto" label="Beta" />
        </template>
        <UInput type="url" placeholder="https://api.example.com/webhook" />
      </UFormField>
    </Example>
    <Example name="Input Group" docs="input-input-group">
      <UFormField label="Website URL">
        <UInput placeholder="example.com" trailing-icon="i-lucide-info">
          <template #leading>https://</template>
        </UInput>
      </UFormField>
    </Example>
    <Example name="Button Group" docs="input-button-group">
      <UFormField label="Search">
        <UFieldGroup>
          <UInput placeholder="Type to search..." />
          <UButton color="neutral" variant="outline" label="Search" />
        </UFieldGroup>
      </UFormField>
    </Example>
    <Example name="Form" docs="input-form">
      <form class="w-full max-w-sm">
        <div class="flex w-full flex-col gap-6">
          <UFormField label="Name">
            <UInput placeholder="Evil Rabbit" required />
          </UFormField>
          <UFormField label="Email" help="We'll never share your email with anyone.">
            <UInput type="email" placeholder="john@example.com" />
          </UFormField>
          <div class="grid grid-cols-2 gap-4">
            <UFormField label="Phone">
              <UInput type="tel" placeholder="+1 (555) 123-4567" />
            </UFormField>
            <UFormField label="Country">
              <USelect :items="countries" default-value="us" />
            </UFormField>
          </div>
          <UFormField label="Address">
            <UInput placeholder="123 Main St" />
          </UFormField>
          <div class="flex items-center gap-3">
            <UButton color="neutral" variant="outline" label="Cancel" />
            <UButton type="submit" label="Submit" />
          </div>
        </div>
      </form>
    </Example>
    <Example name="With Value">
      <UInput default-value="shadcn" aria-label="Username" />
    </Example>
    <Example name="Width">
      <UInput class="max-w-48" placeholder="Search..." />
    </Example>
    <Example name="Size" no-counterpart="shadcn/ui's Input has one size, Nuxt UI's md.">
      <div class="flex flex-col gap-2">
        <UInput v-for="size in sizes" :key="size" :size="size" :placeholder="size" />
      </div>
    </Example>
  </ComponentPage>
</template>
