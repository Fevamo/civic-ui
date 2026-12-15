<script setup>
import { ref } from 'vue'
import { DataTable } from 'civic-ui'

const columns = [
  { key: 'service', label: 'Service', sortable: true },
  { key: 'office', label: 'Office', sortable: true },
  { key: 'status', label: 'Status' }
]

const rows = [
  { id: 1, service: 'Resident parking permit', office: 'Traffic', status: 'Open' },
  { id: 2, service: 'Bulky waste collection', office: 'Waste', status: 'Open' },
  { id: 3, service: 'Marriage registration', office: 'Registry', status: 'Appointment only' },
  { id: 4, service: 'Trade licence', office: 'Business', status: 'Open' }
]

const sortBy = ref('service')
const sortDir = ref('asc')
</script>

<template>
  <DataTable
    v-model:sort-by="sortBy"
    v-model:sort-dir="sortDir"
    :columns="columns"
    :rows="rows"
    caption="Services offered at the town hall"
  />
</template>
