<script setup lang="ts">
const longMessage =
  "The first line of the message.\nThe second line.\nThe third line.\nThe fourth line.\nThe fifth line makes the field grow.";
</script>

<template>
  <ParityPage slug="textarea">
    <ParityExample name="Demo" docs="textarea-demo">
      <UTextarea placeholder="Type your message here." />
    </ParityExample>
    <ParityExample name="Field" docs="textarea-field">
      <UFormField label="Message" description="Enter your message below.">
        <UTextarea placeholder="Type your message here." />
      </UFormField>
    </ParityExample>
    <ParityExample name="Disabled" docs="textarea-disabled">
      <UFormField label="Message">
        <UTextarea placeholder="Type your message here." disabled />
      </UFormField>
    </ParityExample>
    <ParityExample name="Invalid" docs="textarea-invalid">
      <UFormField label="Message" help="Please enter a valid message." error>
        <UTextarea placeholder="Type your message here." />
      </UFormField>
    </ParityExample>
    <ParityExample name="Button" docs="textarea-button">
      <div class="grid w-full gap-2">
        <UTextarea placeholder="Type your message here." />
        <UButton label="Send message" />
      </div>
    </ParityExample>
    <ParityExample name="Long Value">
      <UTextarea :default-value="longMessage" autoresize aria-label="Message" />
    </ParityExample>
    <ParityExample name="Width">
      <UTextarea class="max-w-48" placeholder="Type your message here." />
    </ParityExample>
  </ParityPage>
</template>
