<script setup>
import { StatsSection } from 'civic-ui'
</script>

<template>
  <StatsSection
    title="Nordholm in numbers"
    background="light"
    :stats="[
      { value: '248,000', label: 'Residents' },
      { value: '96 %', label: 'Applications decided on time' },
      { value: '32', label: 'Public services online' },
      { value: '1936', label: 'The year the town hall opened' }
    ]"
  />
</template>
