<script setup>
import { ref } from 'vue'
import { NotificationCenter } from 'civic-ui'

const items = ref([
  { id: 1, title: 'Application moved forward', text: 'NH-2026-004182 is now with the building committee.', time: '10 minutes ago', read: false },
  { id: 2, title: 'Document missing', text: 'Please upload the site plan for your application.', time: 'Yesterday', read: false },
  { id: 3, title: 'Appointment confirmed', text: 'Thursday, 10:30, room 114.', time: '2 December', read: true }
])

function markRead(id) {
  const item = items.value.find((entry) => entry.id === id)
  if (item) item.read = true
}

function markAllRead() {
  items.value.forEach((item) => (item.read = true))
}
</script>

<template>
  <NotificationCenter :items="items" @mark-read="markRead" @mark-all-read="markAllRead" />
</template>
