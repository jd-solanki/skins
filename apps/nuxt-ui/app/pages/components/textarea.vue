<script setup lang="ts">
const longMessage =
  "The first line of the message.\nThe second line.\nThe third line.\nThe fourth line.\nThe fifth line makes the field grow.";
</script>

<template>
  <ComponentPage slug="textarea">
    <Example name="Default">
      <UTextarea placeholder="Type your message here." />
    </Example>
    <Example name="With Value">
      <UTextarea default-value="Thanks for the help." aria-label="Message" />
    </Example>
    <Example name="Long Value">
      <UTextarea :default-value="longMessage" autoresize aria-label="Message" />
    </Example>
    <Example name="Width">
      <UTextarea class="max-w-48" placeholder="Type your message here." />
    </Example>
    <Example name="Disabled">
      <div class="flex flex-col gap-2">
        <UTextarea placeholder="Type your message here." disabled />
        <UTextarea default-value="Thanks for the help." aria-label="Message" disabled />
      </div>
    </Example>
    <Example name="Invalid">
      <div class="flex flex-col gap-2">
        <UTextarea placeholder="Type your message here." color="error" highlight />
        <UTextarea default-value="Too short." aria-label="Message" color="error" highlight />
      </div>
    </Example>
  </ComponentPage>
</template>
