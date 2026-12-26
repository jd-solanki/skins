<script setup lang="ts">
const longMessage =
  "The first line of the message.\nThe second line.\nThe third line.\nThe fourth line.\nThe fifth line makes the field grow.";
</script>

<template>
  <ComponentPage slug="textarea">
    <Example name="Demo" docs="textarea-demo">
      <UTextarea placeholder="Type your message here." />
    </Example>
    <Example name="Field" docs="textarea-field">
      <UFormField label="Message" description="Enter your message below.">
        <UTextarea placeholder="Type your message here." />
      </UFormField>
    </Example>
    <Example name="Disabled" docs="textarea-disabled">
      <UFormField label="Message">
        <UTextarea placeholder="Type your message here." disabled />
      </UFormField>
    </Example>
    <Example name="Invalid" docs="textarea-invalid">
      <UFormField label="Message" help="Please enter a valid message." error>
        <UTextarea placeholder="Type your message here." />
      </UFormField>
    </Example>
    <Example name="Button" docs="textarea-button">
      <div class="grid w-full gap-2">
        <UTextarea placeholder="Type your message here." />
        <UButton label="Send message" />
      </div>
    </Example>
    <Example name="Long Value">
      <UTextarea :default-value="longMessage" autoresize aria-label="Message" />
    </Example>
    <Example name="Width">
      <UTextarea class="max-w-48" placeholder="Type your message here." />
    </Example>
  </ComponentPage>
</template>
