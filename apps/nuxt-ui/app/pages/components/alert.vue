<template>
  <ComponentPage slug="alert">
    <Example name="Default">
      <div class="max-w-md">
        <UAlert
          color="neutral"
          variant="outline"
          icon="i-lucide-circle-check"
          title="Account updated successfully"
          description="Your profile information has been saved. Changes will be reflected immediately."
        />
      </div>
    </Example>
    <Example name="Destructive">
      <div class="max-w-md">
        <UAlert
          color="error"
          variant="outline"
          icon="i-lucide-circle-alert"
          title="Payment failed"
          description="Your payment could not be processed. Please check your payment method and try again."
        />
      </div>
    </Example>
    <Example name="Without Icon">
      <div class="max-w-md">
        <UAlert
          color="neutral"
          variant="outline"
          title="New feature available"
          description="You can enable dark mode in your account settings."
        />
      </div>
    </Example>
    <Example name="Title Only">
      <div class="grid max-w-md items-start gap-4">
        <UAlert
          color="neutral"
          variant="outline"
          icon="i-lucide-info"
          title="New feature available"
        />
        <UAlert color="neutral" variant="outline" title="New feature available" />
      </div>
    </Example>
    <Example name="Description Only">
      <div class="max-w-md">
        <UAlert
          color="neutral"
          variant="outline"
          icon="i-lucide-info"
          description="You can enable dark mode in your account settings."
        />
      </div>
    </Example>
    <Example name="With Link">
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
    </Example>
    <Example name="Action">
      <div class="grid max-w-md items-start gap-4">
        <UAlert
          color="neutral"
          variant="outline"
          orientation="horizontal"
          title="Dark mode is now available"
          description="Enable it under your profile settings to get started."
          :actions="[{ label: 'Enable' }]"
        />
        <UAlert
          color="neutral"
          variant="outline"
          orientation="horizontal"
          icon="i-lucide-info"
          title="Dark mode is now available"
          :actions="[{ label: 'Enable', color: 'neutral', variant: 'outline' }]"
        />
      </div>
    </Example>
  </ComponentPage>
</template>
