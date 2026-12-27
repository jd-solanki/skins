<script setup lang="ts">
const state = reactive({ name: "", email: "", password: "", confirmPassword: "" });
</script>

<template>
  <UCard
    title="Create an account"
    description="Enter your information below to create your account"
  >
    <UForm :state="state" class="flex flex-col gap-6">
      <UFormField name="name" label="Full Name">
        <UInput v-model="state.name" type="text" placeholder="John Doe" required />
      </UFormField>
      <UFormField
        name="email"
        label="Email"
        help="We'll use this to contact you. We will not share your email with anyone else."
      >
        <UInput v-model="state.email" type="email" placeholder="m@example.com" required />
      </UFormField>
      <UFormField name="password" label="Password" help="Must be at least 8 characters long.">
        <UInput v-model="state.password" type="password" required />
      </UFormField>
      <UFormField
        name="confirmPassword"
        label="Confirm Password"
        help="Please confirm your password."
      >
        <UInput v-model="state.confirmPassword" type="password" required />
      </UFormField>
      <div class="flex flex-col gap-3">
        <UButton type="submit" block label="Create Account" />
        <UButton color="neutral" variant="outline" block label="Sign up with Google" />
        <p class="px-6 text-center text-sm leading-normal text-muted-foreground">
          Already have an account?
          <a href="#" class="underline underline-offset-4 hover:text-primary">Sign in</a>
        </p>
      </div>
    </UForm>
  </UCard>
</template>
