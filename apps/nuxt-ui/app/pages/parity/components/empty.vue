<template>
  <ParityPage slug="empty">
    <ParityExample name="Demo" docs="empty-demo">
      <UEmpty
        icon="i-tabler-folder-code"
        title="No Projects Yet"
        description="You haven't created any projects yet. Get started by creating your first project."
        :actions="[
          { label: 'Create Project' },
          { label: 'Import Project', color: 'neutral', variant: 'outline' },
        ]"
      >
        <template #footer>
          <UButton variant="link" to="#" class="text-muted-foreground" size="sm">
            Learn More <UIcon name="i-lucide-arrow-up-right" />
          </UButton>
        </template>
      </UEmpty>
    </ParityExample>
    <ParityExample name="Outline" docs="empty-outline">
      <UEmpty
        variant="outline"
        icon="i-tabler-cloud"
        title="Cloud Storage Empty"
        description="Upload files to your cloud storage to access them anywhere."
        :actions="[{ label: 'Upload Files', color: 'neutral', variant: 'outline', size: 'sm' }]"
      />
    </ParityExample>
    <ParityExample name="Background" docs="empty-background">
      <UEmpty
        class="h-full"
        variant="soft"
        icon="i-tabler-bell"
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
        :ui="{ description: 'max-w-xs text-pretty' }"
      />
    </ParityExample>
    <ParityExample name="Avatar" docs="empty-avatar">
      <UEmpty
        :avatar="{
          src: 'https://github.com/shadcn.png',
          text: 'LR',
          ui: { image: 'grayscale' },
        }"
        title="User Offline"
        description="This user is currently offline. You can leave a message to notify them or try again later."
        :actions="[{ label: 'Leave Message', size: 'sm' }]"
      />
    </ParityExample>
    <ParityExample name="Avatar Group" docs="empty-avatar-group">
      <UEmpty
        title="No Team Members"
        description="Invite your team to collaborate on this project."
      >
        <template #leading>
          <UAvatarGroup size="3xl" class="*:grayscale">
            <UAvatar src="https://github.com/shadcn.png" alt="@shadcn" text="CN" />
            <UAvatar src="https://github.com/maxleiter.png" alt="@maxleiter" text="LR" />
            <UAvatar src="https://github.com/evilrabbit.png" alt="@evilrabbit" text="ER" />
          </UAvatarGroup>
        </template>
        <template #actions>
          <UButton size="sm"><UIcon name="i-lucide-plus" /> Invite Members</UButton>
        </template>
      </UEmpty>
    </ParityExample>
    <ParityExample name="InputGroup" docs="empty-input-group">
      <UEmpty
        title="404 - Not Found"
        description="The page you're looking for doesn't exist. Try searching for what you need below."
      >
        <template #body>
          <UInput class="sm:w-3/4" icon="i-lucide-search" placeholder="Try searching for pages...">
            <template #trailing><UKbd value="/" /></template>
          </UInput>
        </template>
        <template #footer>
          <p>Need help? <a href="#">Contact support</a></p>
        </template>
      </UEmpty>
    </ParityExample>
    <ParityExample name="Loading">
      <UEmpty
        loading
        title="Processing your request"
        description="Please wait while we process your request. Do not refresh the page."
      />
    </ParityExample>
    <ParityExample name="With Link">
      <UEmpty icon="i-lucide-search" title="404 - Not Found">
        <template #description>
          The page does not exist. Need help? <a href="#support">Contact support</a>
        </template>
      </UEmpty>
    </ParityExample>
  </ParityPage>
</template>
