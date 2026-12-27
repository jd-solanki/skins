<script setup lang="ts">
import type { TableColumn } from "@nuxt/ui";

const desktopItems = [
  { value: "hard-disks", label: "Hard disks" },
  { value: "external-disks", label: "External disks" },
  { value: "cds-dvds", label: "CDs, DVDs, and iPods" },
  { value: "connected-servers", label: "Connected servers" },
];

interface Person {
  id: string;
  name: string;
  email: string;
  role: string;
}

const people: Person[] = [
  { id: "1", name: "Sarah Chen", email: "sarah.chen@example.com", role: "Admin" },
  { id: "2", name: "Marcus Rodriguez", email: "marcus.rodriguez@example.com", role: "User" },
  { id: "3", name: "Priya Patel", email: "priya.patel@example.com", role: "User" },
  { id: "4", name: "David Kim", email: "david.kim@example.com", role: "Editor" },
];
const columns: TableColumn<Person>[] = [
  { id: "select", meta: { class: { th: "w-8" } } },
  { accessorKey: "name", header: "Name", meta: { class: { td: "font-medium" } } },
  { accessorKey: "email", header: "Email" },
  { accessorKey: "role", header: "Role" },
];
const selectedPeople = ref({ 0: true });
</script>

<template>
  <ParityPage slug="checkbox">
    <ParityExample name="Demo" docs="checkbox-demo">
      <div class="flex w-full max-w-sm flex-col gap-6">
        <UCheckbox label="Accept terms and conditions" />
        <UCheckbox
          :default-value="true"
          label="Accept terms and conditions"
          description="By clicking this checkbox, you agree to the terms."
        />
        <UCheckbox disabled label="Enable notifications" />
        <UCheckbox
          variant="card"
          label="Enable notifications"
          description="You can enable or disable notifications at any time."
        />
      </div>
    </ParityExample>
    <ParityExample name="Invalid State" docs="checkbox-invalid">
      <div class="mx-auto w-56">
        <UFormField error>
          <UCheckbox label="Accept terms and conditions" />
        </UFormField>
      </div>
    </ParityExample>
    <ParityExample name="Basic" docs="checkbox-basic">
      <div class="mx-auto w-56">
        <UCheckbox label="Accept terms and conditions" />
      </div>
    </ParityExample>
    <ParityExample name="Description" docs="checkbox-description">
      <div class="mx-auto w-72">
        <UCheckbox
          :default-value="true"
          label="Accept terms and conditions"
          description="By clicking this checkbox, you agree to the terms and conditions."
        />
      </div>
    </ParityExample>
    <ParityExample name="Disabled" docs="checkbox-disabled">
      <div class="mx-auto w-56">
        <UCheckbox disabled label="Enable notifications" />
      </div>
    </ParityExample>
    <ParityExample name="Group" docs="checkbox-group">
      <UFormField
        label="Show these items on the desktop:"
        description="Select the items you want to show on the desktop."
      >
        <UCheckboxGroup
          :default-value="['hard-disks', 'external-disks']"
          :items="desktopItems"
          :ui="{ label: 'font-normal' }"
        />
      </UFormField>
    </ParityExample>
    <ParityExample name="Table" docs="checkbox-table">
      <UTable v-model:row-selection="selectedPeople" :data="people" :columns="columns">
        <template #select-header="{ table }">
          <UCheckbox
            :model-value="table.getIsAllRowsSelected()"
            @update:model-value="(value) => table.toggleAllRowsSelected(!!value)"
          />
        </template>
        <template #select-cell="{ row }">
          <UCheckbox
            :model-value="row.getIsSelected()"
            @update:model-value="(value) => row.toggleSelected(!!value)"
          />
        </template>
      </UTable>
    </ParityExample>
    <ParityExample name="Checked Choice Card">
      <div class="w-full max-w-sm">
        <UCheckbox
          :default-value="true"
          variant="card"
          label="Share across devices"
          description="Focus is shared across devices."
        />
      </div>
    </ParityExample>
    <ParityExample name="Invalid Checked">
      <div class="w-72">
        <UFormField error>
          <UCheckbox :default-value="true" label="Enable notifications" />
        </UFormField>
      </div>
    </ParityExample>
    <ParityExample name="Disabled Checked">
      <div class="w-72">
        <UCheckbox disabled :default-value="true" label="Share across devices" />
      </div>
    </ParityExample>
  </ParityPage>
</template>
