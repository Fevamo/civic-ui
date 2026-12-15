<script setup>
import { AppButton, Navbar } from 'civic-ui'

const items = [
  {
    label: 'Services',
    children: [
      { label: 'Parking permits', href: '#' },
      { label: 'Waste collection', href: '#' },
      { label: 'Building applications', href: '#' }
    ]
  },
  { label: 'Council', href: '#' },
  { label: 'News', href: '#' }
]
</script>

<template>
  <Navbar :sticky="false" :items="items" links-align="start">
    <template #brand>
      <a href="#" style="font-weight: 700; color: inherit; text-decoration: none">Nordholm</a>
    </template>
    <template #actions>
      <AppButton size="sm" href="#">Contact</AppButton>
    </template>
  </Navbar>
</template>
