<script setup lang="ts">
const cover =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 9'%3E%3Crect width='16' height='9' fill='%23888'/%3E%3C/svg%3E";

const features = [
  "Choose a schedule (daily, or weekly).",
  "Send to channels or specific teammates.",
  "Include charts, tables, and key metrics.",
];

const spacingOptions = [
  { class: "[--card-spacing:--spacing(4)]", label: "16px", value: "4" },
  { class: "[--card-spacing:--spacing(5)]", label: "20px", value: "5" },
  { class: "[--card-spacing:--spacing(6)]", label: "24px", value: "6" },
  { class: "[--card-spacing:--spacing(8)]", label: "32px", value: "8" },
];
const spacing = ref("4");
const selectedSpacing = computed(() =>
  spacingOptions.find((option) => option.value === spacing.value),
);
</script>

<template>
  <ParityPage slug="card">
    <ParityExample name="Demo" docs="card-demo">
      <UCard
        class="w-full max-w-sm"
        description="Enter your email below to login to your account"
        :ui="{ footer: 'flex-col gap-2' }"
      >
        <template #title>
          <span>Login to your account</span>
          <UButton variant="link" label="Sign Up" />
        </template>
        <form>
          <div class="flex flex-col gap-6">
            <div class="grid gap-2">
              <label
                for="email"
                class="flex items-center gap-2 text-sm leading-none font-medium select-none"
              >
                Email
              </label>
              <UInput id="email" type="email" placeholder="m@example.com" required />
            </div>
            <div class="grid gap-2">
              <div class="flex items-center">
                <label
                  for="password"
                  class="flex items-center gap-2 text-sm leading-none font-medium select-none"
                >
                  Password
                </label>
                <a href="#" class="ml-auto inline-block text-sm underline-offset-4 hover:underline">
                  Forgot your password?
                </a>
              </div>
              <UInput id="password" type="password" required />
            </div>
          </div>
        </form>
        <template #footer>
          <UButton type="submit" class="w-full" label="Login" />
          <UButton color="neutral" variant="outline" class="w-full" label="Login with Google" />
        </template>
      </UCard>
    </ParityExample>
    <ParityExample name="Size" docs="card-small">
      <!-- Nuxt UI's Card has no size prop. The skin reads shadcn/ui's attribute for it. -->
      <UCard
        data-size="sm"
        class="mx-auto w-full max-w-xs"
        title="Scheduled reports"
        description="Weekly snapshots. No more manual exports."
        :ui="{ footer: 'flex-col gap-2' }"
      >
        <ul class="grid gap-2 py-2 text-sm">
          <li v-for="feature in features" :key="feature" class="flex gap-2">
            <UIcon
              name="i-lucide-chevron-right"
              class="mt-0.5 size-4 shrink-0 text-muted-foreground"
            />
            <span>{{ feature }}</span>
          </li>
        </ul>
        <template #footer>
          <UButton size="sm" class="w-full" label="Set up scheduled reports" />
          <UButton
            color="neutral"
            variant="outline"
            size="sm"
            class="w-full"
            label="See what's new"
          />
        </template>
      </UCard>
    </ParityExample>
    <ParityExample name="Spacing" docs="card-spacing">
      <div class="mx-auto grid w-full max-w-sm gap-4">
        <UToggleGroup
          v-model="spacing"
          :items="spacingOptions.map(({ label, value }) => ({ label, value }))"
          variant="outline"
          size="sm"
          class="justify-center"
        />
        <UCard
          :class="selectedSpacing?.class"
          description="Enter your email below to login to your account"
          :ui="{ footer: 'flex-col gap-2' }"
        >
          <template #title>
            <span>Login to your account</span>
            <UButton variant="link" label="Sign Up" />
          </template>
          <form>
            <div class="flex flex-col gap-6">
              <div class="grid gap-2">
                <label
                  for="email-spacing"
                  class="flex items-center gap-2 text-sm leading-none font-medium select-none"
                >
                  Email
                </label>
                <UInput id="email-spacing" type="email" placeholder="m@example.com" required />
              </div>
              <div class="grid gap-2">
                <div class="flex items-center">
                  <label
                    for="password-spacing"
                    class="flex items-center gap-2 text-sm leading-none font-medium select-none"
                  >
                    Password
                  </label>
                  <a
                    href="#"
                    class="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                  >
                    Forgot your password?
                  </a>
                </div>
                <UInput id="password-spacing" type="password" required />
              </div>
            </div>
          </form>
          <template #footer>
            <UButton type="submit" class="w-full" label="Login" />
            <UButton color="neutral" variant="outline" class="w-full" label="Login with Google" />
          </template>
        </UCard>
      </div>
    </ParityExample>
    <ParityExample name="Edge to Edge" docs="card-edge-to-edge">
      <UCard
        class="mx-auto w-full max-w-sm"
        title="Terms of Service"
        description="Review the terms before accepting the agreement."
        :ui="{ body: '-mb-(--card-spacing)', footer: 'justify-end gap-2' }"
      >
        <div
          class="-mx-(--card-spacing) max-h-48 space-y-4 overflow-y-scroll border-t bg-muted/50 px-(--card-spacing) py-4 text-sm leading-relaxed"
        >
          <p>
            These terms govern your use of the workspace, including access to shared documents,
            project files, and collaboration tools.
          </p>
          <p>
            You are responsible for the content you upload and for ensuring that your team has the
            appropriate permissions to view or edit it.
          </p>
          <p>
            We may update features or limits as the service evolves. When those changes materially
            affect your workflow, we will notify your workspace administrators.
          </p>
          <p>
            By continuing, you agree to keep your account credentials secure and to follow your
            organization's acceptable use policies.
          </p>
        </div>
        <template #footer>
          <UButton color="neutral" variant="outline" label="Decline" />
          <UButton label="Accept" />
        </template>
      </UCard>
    </ParityExample>
    <ParityExample name="Image" docs="card-image">
      <!-- The header slot is the only place above the title, and it replaces the title. -->
      <UCard class="relative mx-auto w-full max-w-sm pt-0">
        <template #header>
          <div class="absolute inset-0 z-30 aspect-video bg-black/35" />
          <img
            src="https://avatar.vercel.sh/shadcn1"
            alt="Event cover"
            class="relative z-20 aspect-video w-full object-cover brightness-60 grayscale dark:brightness-40"
          />
        </template>
        <div class="flex items-start justify-between gap-1.5">
          <div class="flex flex-col gap-1.5">
            <p class="text-base font-medium">Design systems meetup</p>
            <p class="text-sm text-muted-foreground">
              A practical talk on component APIs, accessibility, and shipping faster.
            </p>
          </div>
          <div>
            <UBadge color="neutral" variant="soft" label="Featured" />
          </div>
        </div>
        <template #footer>
          <UButton class="w-full" label="View Event" />
        </template>
      </UCard>
    </ParityExample>
    <ParityExample name="Title Only">
      <UCard class="w-full max-w-sm" title="Scheduled reports" />
    </ParityExample>
    <ParityExample name="Content Only">
      <UCard class="w-full max-w-sm">
        <p>Send key metrics to channels or to specific teammates.</p>
      </UCard>
    </ParityExample>
    <ParityExample name="With Borders">
      <UCard
        class="w-full max-w-sm"
        title="Scheduled reports"
        description="Weekly snapshots. No more manual exports."
        :ui="{ header: 'border-b', footer: 'border-t' }"
      >
        <p>Send key metrics to channels or to specific teammates.</p>
        <template #footer>
          <UButton color="neutral" variant="outline" label="See what's new" />
        </template>
      </UCard>
    </ParityExample>
    <ParityExample name="Image Without Overlay">
      <UCard class="w-full max-w-sm">
        <template #header>
          <img :src="cover" alt="Event cover" class="aspect-video w-full object-cover" />
        </template>
        <p>A practical talk on component APIs, accessibility, and shipping faster.</p>
        <template #footer>
          <UButton class="w-full" label="View Event" />
        </template>
      </UCard>
    </ParityExample>
  </ParityPage>
</template>
