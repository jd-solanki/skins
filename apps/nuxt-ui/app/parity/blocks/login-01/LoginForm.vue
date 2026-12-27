<script setup lang="ts">
const credentials = reactive({ email: "", password: "" });
</script>

<template>
  <div class="flex flex-col gap-6">
    <UCard
      title="Login to your account"
      description="Enter your email below to login to your account"
    >
      <UForm :state="credentials">
        <div class="flex w-full flex-col gap-6">
          <UFormField name="email" label="Email">
            <UInput v-model="credentials.email" type="email" placeholder="m@example.com" required />
          </UFormField>
          <UFormField name="password" label="Password">
            <template #hint>
              <a
                href="#"
                class="inline-block text-sm text-default underline-offset-4 hover:underline"
                >Forgot your password?</a
              >
            </template>
            <UInput v-model="credentials.password" type="password" required />
          </UFormField>
          <div class="flex w-full flex-col gap-3">
            <UButton type="submit" label="Login" />
            <UButton color="neutral" variant="outline" label="Login with Google" />
            <p class="text-center text-sm leading-normal text-muted">
              Don't have an account?
              <a href="#" class="underline underline-offset-4 hover:text-primary">Sign up</a>
            </p>
          </div>
        </div>
      </UForm>
    </UCard>
  </div>
</template>
