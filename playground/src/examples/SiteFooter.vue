<script setup>
import { SiteFooter } from 'civic-ui'

const columns = [
  {
    title: 'Services',
    links: [
      { label: 'Parking permits', href: '#' },
      { label: 'Waste collection', href: '#' },
      { label: 'Building applications', href: '#' },
      { label: 'Libraries', href: '#' }
    ]
  },
  {
    title: 'Council',
    links: [
      { label: 'Meetings', href: '#' },
      { label: 'Budgets', href: '#' },
      { label: 'Jobs', href: '#' }
    ]
  }
]
</script>

<template>
  <SiteFooter
    :heading-level="2"
    :columns="columns"
    :legal-links="[
      { label: 'Imprint', href: '#' },
      { label: 'Privacy', href: '#' },
      { label: 'Accessibility statement', href: '#' }
    ]"
    :address="['Town Hall Square 1', '12345 Nordholm']"
    email="info@nordholm.example"
    phone="+49 1234 5678"
    copyright="© 2026 City of Nordholm"
  >
    <template #brand>
      <p style="font-size: 2rem; font-weight: 700; margin: 0 0 0.8rem">Nordholm</p>
      <p style="font-size: 1.4rem; line-height: 1.5; margin: 0">The city administration, online.</p>
    </template>
  </SiteFooter>
</template>
