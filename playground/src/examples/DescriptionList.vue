<script setup>
import { DescriptionList } from 'civic-ui'

const items = [
  { term: 'Reference', value: 'NH-2026-004182', copyable: true },
  { term: 'Received', value: '2 December 2026' },
  { term: 'Office', value: 'Building office, room 114' },
  { term: 'Contact', value: 'bauamt@nordholm.example', href: 'mailto:bauamt@nordholm.example' }
]
</script>

<template>
  <DescriptionList :items="items" />
</template>
