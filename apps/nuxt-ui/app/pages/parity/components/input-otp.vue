<script setup lang="ts">
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
const code = ["1", "2", "3", "4", "5", "6"];

const password = ref<string[]>([]);
const wrongCode = ref(["0", "0", "0", "0", "0", "0"]);
</script>

<template>
  <ParityPage slug="input-otp">
    <ParityExample name="Demo" docs="input-otp-demo">
      <UPinInput otp :length="6" :default-value="code" />
    </ParityExample>
    <ParityExample name="Pattern" docs="input-otp-pattern">
      <UFormField class="w-fit" label="Digits Only">
        <UPinInput otp type="number" :length="6" />
      </UFormField>
    </ParityExample>
    <ParityExample name="Separator" docs="input-otp-separator">
      <UPinInput otp :length="6" :separator="2">
        <template #separator>
          <UIcon name="i-lucide-minus" />
        </template>
      </UPinInput>
    </ParityExample>
    <ParityExample name="Disabled" docs="input-otp-disabled">
      <UPinInput otp :length="6" :separator="3" :default-value="code" disabled>
        <template #separator>
          <UIcon name="i-lucide-minus" />
        </template>
      </UPinInput>
    </ParityExample>
    <ParityExample name="Controlled" docs="input-otp-controlled">
      <div class="space-y-2">
        <UPinInput v-model="password" otp :length="6" />
        <div class="text-center text-sm">
          <template v-if="password.length === 0">Enter your one-time password.</template>
          <template v-else>You entered: {{ password.join("") }}</template>
        </div>
      </div>
    </ParityExample>
    <ParityExample name="Invalid" docs="input-otp-invalid">
      <UPinInput v-model="wrongCode" otp :length="6" :separator="2" color="error" highlight>
        <template #separator>
          <UIcon name="i-lucide-minus" />
        </template>
      </UPinInput>
    </ParityExample>
    <ParityExample name="Four Digits" docs="input-otp-four-digits">
      <UPinInput otp type="number" :length="4" />
    </ParityExample>
    <ParityExample name="Alphanumeric" docs="input-otp-alphanumeric">
      <UPinInput otp :length="6" :separator="3">
        <template #separator>
          <UIcon name="i-lucide-minus" />
        </template>
      </UPinInput>
    </ParityExample>
    <ParityExample name="Form" docs="input-otp-form">
      <UCard class="mx-auto max-w-md" title="Verify your login">
        <template #description>
          Enter the verification code we sent to your email address:
          <span class="font-medium">m@example.com</span>.
        </template>
        <UFormField label="Verification code">
          <template #hint>
            <UButton size="xs" color="neutral" variant="outline">
              <UIcon name="i-lucide-refresh-cw" class="size-3" />
              Resend Code
            </UButton>
          </template>
          <UPinInput
            otp
            required
            fixed
            :length="6"
            :separator="3"
            :ui="{ base: 'h-12 w-11 text-xl', separator: 'mx-2' }"
          >
            <template #separator>
              <UIcon name="i-lucide-minus" class="size-6" />
            </template>
          </UPinInput>
          <template #help>
            <a href="#">I no longer have access to this email address.</a>
          </template>
        </UFormField>
        <template #footer>
          <div class="flex w-full flex-col gap-3">
            <UButton type="submit" class="w-full" label="Verify" />
            <div class="text-sm text-muted-foreground">
              Having trouble signing in?
              <a href="#" class="underline underline-offset-4 transition-colors hover:text-primary">
                Contact support
              </a>
            </div>
          </div>
        </template>
      </UCard>
    </ParityExample>
    <ParityExample name="Size" no-counterpart="shadcn/ui's Input OTP has one size, Nuxt UI's md.">
      <div class="flex flex-col items-start gap-2">
        <UPinInput v-for="size in sizes" :key="size" :size="size" :default-value="code" />
      </div>
    </ParityExample>
    <ParityExample
      name="Masked"
      no-counterpart="shadcn/ui's Input OTP always shows what the user typed."
    >
      <UPinInput mask :default-value="code" />
    </ParityExample>
  </ParityPage>
</template>
