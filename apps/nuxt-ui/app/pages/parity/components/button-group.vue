<script setup lang="ts">
import ButtonGroupDemo from "~/parity/examples/button-group/Demo.vue";
import ButtonGroupDropdown from "~/parity/examples/button-group/Dropdown.vue";
import ButtonGroupInputGroup from "~/parity/examples/button-group/InputGroup.vue";
import ButtonGroupPopover from "~/parity/examples/button-group/Popover.vue";
import ButtonGroupSelect from "~/parity/examples/button-group/Select.vue";
</script>

<template>
  <ParityPage slug="button-group">
    <ParityExample name="Demo" docs="button-group-demo">
      <ButtonGroupDemo />
    </ParityExample>
    <ParityExample name="Orientation" docs="button-group-orientation">
      <UFieldGroup orientation="vertical" aria-label="Media controls" class="h-fit">
        <UButton color="neutral" variant="outline" icon="i-lucide-plus" />
        <UButton color="neutral" variant="outline" icon="i-lucide-minus" />
      </UFieldGroup>
    </ParityExample>
    <ParityExample name="Size" docs="button-group-size">
      <div class="flex flex-col items-start gap-8">
        <UFieldGroup size="sm">
          <UButton color="neutral" variant="outline" label="Small" />
          <UButton color="neutral" variant="outline" label="Button" />
          <UButton color="neutral" variant="outline" label="Group" />
          <UButton color="neutral" variant="outline" icon="i-lucide-plus" />
        </UFieldGroup>
        <UFieldGroup>
          <UButton color="neutral" variant="outline" label="Default" />
          <UButton color="neutral" variant="outline" label="Button" />
          <UButton color="neutral" variant="outline" label="Group" />
          <UButton color="neutral" variant="outline" icon="i-lucide-plus" />
        </UFieldGroup>
        <UFieldGroup size="lg">
          <UButton color="neutral" variant="outline" label="Large" />
          <UButton color="neutral" variant="outline" label="Button" />
          <UButton color="neutral" variant="outline" label="Group" />
          <UButton color="neutral" variant="outline" icon="i-lucide-plus" />
        </UFieldGroup>
      </div>
    </ParityExample>
    <ParityExample name="Nested" docs="button-group-nested">
      <UFieldGroup>
        <UFieldGroup>
          <UButton color="neutral" variant="outline" icon="i-lucide-plus" />
        </UFieldGroup>
        <UFieldGroup>
          <UInput placeholder="Send a message...">
            <template #trailing>
              <UTooltip text="Voice Mode">
                <UIcon name="i-lucide-audio-lines" />
              </UTooltip>
            </template>
          </UInput>
        </UFieldGroup>
      </UFieldGroup>
    </ParityExample>
    <ParityExample name="Separator" docs="button-group-separator">
      <UFieldGroup size="sm">
        <UButton color="neutral" variant="soft" label="Copy" />
        <USeparator orientation="vertical" />
        <UButton color="neutral" variant="soft" label="Paste" />
      </UFieldGroup>
    </ParityExample>
    <ParityExample name="Split" docs="button-group-split">
      <UFieldGroup>
        <UButton color="neutral" variant="soft" label="Button" />
        <USeparator orientation="vertical" />
        <UButton color="neutral" variant="soft" icon="i-tabler-plus" />
      </UFieldGroup>
    </ParityExample>
    <ParityExample name="Input" docs="button-group-input">
      <UFieldGroup>
        <UInput placeholder="Search..." />
        <UButton color="neutral" variant="outline" aria-label="Search">
          <UIcon name="i-lucide-search" class="size-4" />
        </UButton>
      </UFieldGroup>
    </ParityExample>
    <ParityExample name="Input Group" docs="button-group-input-group">
      <ButtonGroupInputGroup />
    </ParityExample>
    <ParityExample name="Dropdown Menu" docs="button-group-dropdown">
      <ButtonGroupDropdown />
    </ParityExample>
    <ParityExample name="Select" docs="button-group-select">
      <ButtonGroupSelect />
    </ParityExample>
    <ParityExample name="Popover" docs="button-group-popover">
      <ButtonGroupPopover />
    </ParityExample>
    <ParityExample name="Vertical Separator">
      <UFieldGroup orientation="vertical">
        <UButton color="neutral" variant="soft" label="Copy" />
        <USeparator />
        <UButton color="neutral" variant="soft" label="Paste" />
      </UFieldGroup>
    </ParityExample>
    <ParityExample name="With Text">
      <UFieldGroup>
        <UBadge color="neutral" variant="outline" size="lg" label="https://" />
        <UInput placeholder="example.com" />
      </UFieldGroup>
    </ParityExample>
  </ParityPage>
</template>
