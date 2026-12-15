<script setup>
import { AppButton, AppShell, Sidebar } from 'civic-ui'

const items = [
  { label: 'Overview', href: '#', active: true },
  { label: 'Applications', href: '#' },
  { label: 'Appointments', href: '#' },
  { label: 'Documents', href: '#' },
  { label: 'Settings', href: '#' }
]
</script>

<template>
  <div class="demo-shell">
    <AppShell title="Service desk">
      <template #sidebar>
        <Sidebar :items="items" />
      </template>
      <template #topbar-start>
        <strong>Applications</strong>
      </template>
      <template #topbar-end>
        <AppButton size="sm" variant="outline">New application</AppButton>
      </template>

      <h1 style="margin-top: 0">Open applications</h1>
      <p class="demo-note">
        The shell owns the skip link, the mobile drawer and the content landmark. Below 1024px the
        sidebar moves into a start-placed modal.
      </p>
    </AppShell>
  </div>
</template>
