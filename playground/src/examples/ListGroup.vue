<script setup>
import { ListGroup } from 'civic-ui'

const items = [
  { label: 'Building applications', href: '#' },
  { label: 'Parking permits', href: '#' },
  { label: 'Waste collection', href: '#' },
  { label: 'Library account', href: '#' }
]
</script>

<template>
  <ListGroup :items="items" />
</template>
