<script setup lang="ts">
import ButtonGroupDemo from "~/examples/button-group/Demo.vue";
import ButtonGroupDropdown from "~/examples/button-group/Dropdown.vue";
import ButtonGroupInputGroup from "~/examples/button-group/InputGroup.vue";
import ButtonGroupPopover from "~/examples/button-group/Popover.vue";
import ButtonGroupSelect from "~/examples/button-group/Select.vue";
</script>

<template>
  <ComponentPage slug="button-group">
    <Example name="Demo" docs="button-group-demo">
      <ButtonGroupDemo />
    </Example>
    <Example name="Orientation" docs="button-group-orientation">
      <UFieldGroup orientation="vertical" aria-label="Media controls" class="h-fit">
        <UButton color="neutral" variant="outline" icon="i-lucide-plus" />
        <UButton color="neutral" variant="outline" icon="i-lucide-minus" />
      </UFieldGroup>
    </Example>
    <Example name="Size" docs="button-group-size">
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
    </Example>
    <Example name="Nested" docs="button-group-nested">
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
    </Example>
    <Example name="Separator" docs="button-group-separator">
      <UFieldGroup size="sm">
        <UButton color="neutral" variant="soft" label="Copy" />
        <USeparator orientation="vertical" />
        <UButton color="neutral" variant="soft" label="Paste" />
      </UFieldGroup>
    </Example>
    <Example name="Split" docs="button-group-split">
      <UFieldGroup>
        <UButton color="neutral" variant="soft" label="Button" />
        <USeparator orientation="vertical" />
        <UButton color="neutral" variant="soft" icon="i-tabler-plus" />
      </UFieldGroup>
    </Example>
    <Example name="Input" docs="button-group-input">
      <UFieldGroup>
        <UInput placeholder="Search..." />
        <UButton color="neutral" variant="outline" aria-label="Search">
          <UIcon name="i-lucide-search" class="size-4" />
        </UButton>
      </UFieldGroup>
    </Example>
    <Example name="Input Group" docs="button-group-input-group">
      <ButtonGroupInputGroup />
    </Example>
    <Example name="Dropdown Menu" docs="button-group-dropdown">
      <ButtonGroupDropdown />
    </Example>
    <Example name="Select" docs="button-group-select">
      <ButtonGroupSelect />
    </Example>
    <Example name="Popover" docs="button-group-popover">
      <ButtonGroupPopover />
    </Example>
    <Example name="Vertical Separator">
      <UFieldGroup orientation="vertical">
        <UButton color="neutral" variant="soft" label="Copy" />
        <USeparator />
        <UButton color="neutral" variant="soft" label="Paste" />
      </UFieldGroup>
    </Example>
    <Example name="With Text">
      <UFieldGroup>
        <UBadge color="neutral" variant="outline" size="lg" label="https://" />
        <UInput placeholder="example.com" />
      </UFieldGroup>
    </Example>
  </ComponentPage>
</template>
