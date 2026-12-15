<script setup>
import { TopBar } from 'civic-ui'
</script>

<template>
  <TopBar
    :links="[
      { label: 'Contact', href: '#' },
      { label: 'Accessibility', href: '/docs/accessibility' },
      { label: 'Jobs', href: '#' }
    ]"
  />
</template>
