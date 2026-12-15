<script setup>
import { AppButton, SiteHeader } from 'civic-ui'

const items = [
  { label: 'Services', href: '#' },
  { label: 'Council', href: '#' },
  { label: 'News', href: '#' },
  { label: 'Contact', href: '#' }
]
</script>

<template>
  <div class="demo-header">
    <SiteHeader
      top-bar
      :utility-links="[
        { label: 'Accessibility', href: '/docs/accessibility' },
        { label: 'Jobs', href: '#' }
      ]"
      :items="items"
      links-align="start"
    >
      <template #brand>
        <a href="#" style="font-weight: 700; color: inherit; text-decoration: none">Nordholm</a>
      </template>
      <template #actions>
        <AppButton size="sm" href="#">Contact</AppButton>
      </template>
    </SiteHeader>
  </div>
</template>

<style scoped>
.demo-header :deep(.cui-navbar) {
  position: static;
}
</style>
