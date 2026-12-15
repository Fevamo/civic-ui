<script setup>
import { EmptyState } from 'civic-ui'
</script>

<template>
  <EmptyState
    :heading-level="2"
    icon="search"
    title="No applications found"
    text="Try a different reference number, or clear the filters and search again."
    :action="{ label: 'Clear filters', href: '#' }"
  />
</template>
