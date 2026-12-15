<script setup>
import { Timeline } from 'civic-ui'

const items = [
  { date: '4 November 2026', title: 'Application received', text: 'Reference NH-2026-004182 was created.' },
  { date: '12 November 2026', title: 'Documents checked', text: 'The site plan and the energy certificate are complete.' },
  { date: '2 December 2026', title: 'Public notice', text: 'The application is on display at the town hall for two weeks.' },
  { date: '18 December 2026', title: 'Decision expected', text: 'The building committee meets at 17:00.' }
]
</script>

<template>
  <Timeline :items="items" :heading-level="2" />
</template>
