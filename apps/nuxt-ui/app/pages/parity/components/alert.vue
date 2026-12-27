<template>
  <ParityPage slug="alert">
    <ParityExample name="Demo" docs="alert-demo">
      <div class="grid w-full max-w-md items-start gap-4">
        <UAlert
          color="neutral"
          variant="outline"
          icon="i-lucide-circle-check"
          title="Payment successful"
          description="Your payment of $29.99 has been processed. A receipt has been sent to your email address."
        />
        <UAlert
          color="neutral"
          variant="outline"
          icon="i-lucide-info"
          title="New feature available"
          description="We've added dark mode support. You can enable it in your account settings."
        />
      </div>
    </ParityExample>
    <ParityExample name="Basic" docs="alert-basic">
      <UAlert
        class="max-w-md"
        color="neutral"
        variant="outline"
        icon="i-lucide-circle-check"
        title="Account updated successfully"
        description="Your profile information has been saved. Changes will be reflected immediately."
      />
    </ParityExample>
    <ParityExample name="Destructive" docs="alert-destructive">
      <UAlert
        class="max-w-md"
        color="error"
        variant="outline"
        icon="i-lucide-circle-alert"
        title="Payment failed"
        description="Your payment could not be processed. Please check your payment method and try again."
      />
    </ParityExample>
    <ParityExample name="Action" docs="alert-action">
      <UAlert
        class="max-w-md"
        color="neutral"
        variant="outline"
        orientation="horizontal"
        title="Dark mode is now available"
        description="Enable it under your profile settings to get started."
        :actions="[{ label: 'Enable' }]"
      />
    </ParityExample>
    <ParityExample name="Custom Colors" docs="alert-colors">
      <UAlert
        class="max-w-md border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-50"
        color="neutral"
        variant="outline"
        icon="i-lucide-triangle-alert"
        title="Your subscription will expire in 3 days."
        description="Renew now to avoid service interruption or upgrade to a paid plan to continue using the service."
      />
    </ParityExample>
    <ParityExample name="Title Only">
      <div class="grid max-w-md items-start gap-4">
        <UAlert
          color="neutral"
          variant="outline"
          icon="i-lucide-info"
          title="New feature available"
        />
        <UAlert color="neutral" variant="outline" title="New feature available" />
      </div>
    </ParityExample>
    <ParityExample name="Description Only">
      <UAlert
        class="max-w-md"
        color="neutral"
        variant="outline"
        icon="i-lucide-info"
        description="You can enable dark mode in your account settings."
      />
    </ParityExample>
    <ParityExample name="With Link">
      <div class="grid max-w-md items-start gap-4">
        <UAlert color="neutral" variant="outline" icon="i-lucide-info">
          <template #title>Read the <a href="#title">release notes</a></template>
          <template #description>
            <p>Dark mode is now available.</p>
            <p>Enable it in your <a href="#description">account settings</a>.</p>
          </template>
        </UAlert>
        <UAlert color="error" variant="outline" icon="i-lucide-circle-alert" title="Payment failed">
          <template #description>
            <p>Check your <a href="#destructive">payment method</a>.</p>
          </template>
        </UAlert>
      </div>
    </ParityExample>
    <ParityExample name="Action With Icon">
      <UAlert
        class="max-w-md"
        color="neutral"
        variant="outline"
        orientation="horizontal"
        icon="i-lucide-info"
        title="Dark mode is now available"
        :actions="[{ label: 'Enable', color: 'neutral', variant: 'outline' }]"
      />
    </ParityExample>
  </ParityPage>
</template>
