<script setup lang="ts">
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
const code = ["1", "2", "3", "4", "5", "6"];
const wrongCode = ["0", "0", "0", "0", "0", "0"];
</script>

<template>
  <ComponentPage slug="input-otp">
    <Example name="Default">
      <UPinInput otp :length="6" />
    </Example>
    <Example name="With Value">
      <UPinInput otp :length="6" :default-value="code" />
    </Example>
    <Example name="Separator">
      <UPinInput otp :length="6" :separator="3" :default-value="code">
        <template #separator>
          <UIcon name="i-lucide-minus" />
        </template>
      </UPinInput>
    </Example>
    <Example name="Pairs">
      <UPinInput otp :length="6" :separator="2">
        <template #separator>
          <UIcon name="i-lucide-minus" />
        </template>
      </UPinInput>
    </Example>
    <Example name="Disabled">
      <UPinInput otp :length="6" :separator="3" :default-value="code" disabled>
        <template #separator>
          <UIcon name="i-lucide-minus" />
        </template>
      </UPinInput>
    </Example>
    <Example name="Invalid">
      <UPinInput otp :length="6" :separator="3" :default-value="wrongCode" color="error" highlight>
        <template #separator>
          <UIcon name="i-lucide-minus" />
        </template>
      </UPinInput>
    </Example>
    <Example name="Size" no-counterpart="shadcn/ui's Input OTP has one size, Nuxt UI's md.">
      <div class="flex flex-col items-start gap-2">
        <UPinInput v-for="size in sizes" :key="size" :size="size" :default-value="code" />
      </div>
    </Example>
    <Example name="Masked" no-counterpart="shadcn/ui's Input OTP always shows what the user typed.">
      <UPinInput mask :default-value="code" />
    </Example>
  </ComponentPage>
</template>
