<script setup lang="ts">
const state = reactive({ name: "", email: "", password: "", confirmPassword: "" });
</script>

<template>
  <div class="flex flex-col gap-6">
    <UCard
      title="Create your account"
      description="Enter your email below to create your account"
      :ui="{ header: 'text-center', title: 'text-xl' }"
    >
      <UForm :state="state" class="flex flex-col gap-6">
        <UFormField name="name" label="Full Name">
          <UInput v-model="state.name" type="text" placeholder="John Doe" required />
        </UFormField>
        <UFormField name="email" label="Email">
          <UInput v-model="state.email" type="email" placeholder="m@example.com" required />
        </UFormField>
        <div class="flex flex-col gap-3">
          <div class="grid grid-cols-2 gap-4">
            <UFormField name="password" label="Password">
              <UInput v-model="state.password" type="password" required />
            </UFormField>
            <UFormField name="confirmPassword" label="Confirm Password">
              <UInput v-model="state.confirmPassword" type="password" required />
            </UFormField>
          </div>
          <p class="text-sm leading-normal text-muted-foreground">
            Must be at least 8 characters long.
          </p>
        </div>
        <div class="flex flex-col gap-3">
          <UButton type="submit" block label="Create Account" />
          <p class="text-center text-sm leading-normal text-muted-foreground">
            Already have an account?
            <a href="#" class="underline underline-offset-4 hover:text-primary">Sign in</a>
          </p>
        </div>
      </UForm>
    </UCard>
    <p class="px-6 text-center text-sm leading-normal text-muted-foreground">
      By clicking continue, you agree to our
      <a href="#" class="underline underline-offset-4 hover:text-primary">Terms of Service</a> and
      <a href="#" class="underline underline-offset-4 hover:text-primary">Privacy Policy</a>.
    </p>
  </div>
</template>
