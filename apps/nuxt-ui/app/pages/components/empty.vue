<template>
  <ComponentPage slug="empty">
    <Example name="Default">
      <UEmpty
        icon="i-lucide-folder-code"
        title="No Projects Yet"
        description="You haven't created any projects yet. Get started by creating your first project."
        :actions="[
          { label: 'Create Project' },
          { label: 'Import Project', color: 'neutral', variant: 'outline' },
        ]"
      />
    </Example>
    <Example name="Outline">
      <UEmpty
        variant="outline"
        icon="i-lucide-cloud"
        title="Cloud Storage Empty"
        description="Upload files to your cloud storage to access them anywhere."
        :actions="[{ label: 'Upload Files', color: 'neutral', variant: 'outline', size: 'sm' }]"
      />
    </Example>
    <Example name="Background">
      <UEmpty
        variant="soft"
        icon="i-lucide-bell"
        title="No Notifications"
        description="You're all caught up. New notifications will appear here."
        :actions="[
          {
            label: 'Refresh',
            icon: 'i-lucide-refresh-ccw',
            color: 'neutral',
            variant: 'outline',
          },
        ]"
      />
    </Example>
    <Example name="Avatar">
      <UEmpty
        :avatar="{ alt: 'Lea Ross' }"
        title="User Offline"
        description="This user is currently offline. You can leave a message to notify them or try again later."
        :actions="[{ label: 'Leave Message', size: 'sm' }]"
      />
    </Example>
    <Example name="Loading">
      <UEmpty
        loading
        title="Processing your request"
        description="Please wait while we process your request. Do not refresh the page."
      />
    </Example>
    <Example name="With Link">
      <UEmpty icon="i-lucide-search" title="404 - Not Found">
        <template #description>
          The page does not exist. Need help? <a href="#support">Contact support</a>
        </template>
      </UEmpty>
    </Example>
    <Example name="Text Only">
      <UEmpty title="No results" description="Try another search." />
    </Example>
  </ComponentPage>
</template>
