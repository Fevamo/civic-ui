<script setup>
import { Breadcrumb } from 'civic-ui'

const items = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/components' },
  { label: 'Building and housing', href: '/components/Card' },
  { label: 'Parking permits' }
]
</script>

<template>
  <Breadcrumb :items="items" />
</template>
