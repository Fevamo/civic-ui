<script setup>
import { ref } from 'vue'
import { Tabs } from 'civic-ui'

const active = ref('overview')
const tabs = [
  { id: 'overview', label: 'Overview' },
  { id: 'fees', label: 'Fees' },
  { id: 'documents', label: 'Documents' }
]
</script>

<template>
  <Tabs v-model="active" :tabs="tabs">
    <template #overview>
      <p>A resident parking permit allows you to park in your zone without a time limit.</p>
    </template>
    <template #fees>
      <p>The first permit costs €30 per year. A second permit for the same household costs €90.</p>
    </template>
    <template #documents>
      <p>Bring your ID, the vehicle registration and proof of address.</p>
    </template>
  </Tabs>
</template>
