<script setup>
import { AppButton, ButtonGroup } from 'civic-ui'
</script>

<template>
  <div class="demo-stack">
    <ButtonGroup aria-label="View">
      <AppButton variant="outline">List</AppButton>
      <AppButton variant="outline">Map</AppButton>
      <AppButton variant="outline">Calendar</AppButton>
    </ButtonGroup>

    <ButtonGroup aria-label="Page size">
      <AppButton size="sm" variant="ghost">10</AppButton>
      <AppButton size="sm" variant="ghost">25</AppButton>
      <AppButton size="sm" variant="ghost">50</AppButton>
    </ButtonGroup>
  </div>
</template>
