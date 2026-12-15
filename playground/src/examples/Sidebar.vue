<script setup>
import { Sidebar } from 'civic-ui'

const items = [
  { label: 'Overview', href: '#', active: true },
  { label: 'Applications', href: '#' },
  { label: 'Appointments', href: '#' },
  { label: 'Documents', href: '#' },
  { label: 'Settings', href: '#' }
]
</script>

<template>
  <div class="demo-shell" style="display: flex">
    <Sidebar :items="items" />
    <div style="padding: 2.4rem">
      <h2 style="margin-top: 0">Applications</h2>
      <p class="demo-note">The rail keeps its own scroll and border; AppShell places it beside the content.</p>
    </div>
  </div>
</template>
