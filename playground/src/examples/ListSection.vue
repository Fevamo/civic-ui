<script setup>
import { ref } from 'vue'
import { ListSection } from 'civic-ui'

const page = ref(1)
const items = [
  {
    title: 'Council approves the 2027 budget',
    date: '3 December 2026',
    category: 'Council',
    excerpt: 'The budget passed after the second reading, with new funding for housing and schools.',
    image: '/media/town-hall.jpg',
    href: '#'
  },
  {
    title: 'The municipal park reopens after restoration',
    date: '28 November 2026',
    category: 'Parks',
    excerpt: 'New paths, a playground and two hundred newly planted trees.',
    image: '/media/park.jpg',
    href: '#'
  },
  {
    title: 'Library extends its opening hours',
    date: '20 November 2026',
    category: 'Culture',
    excerpt: 'The reading room is now open until 20:00 on weekdays.',
    image: '/media/library.jpg',
    href: '#'
  }
]
</script>

<template>
  <ListSection
    eyebrow="News"
    title="Latest from the council"
    intro="Decisions, services and what is changing in Nordholm."
    :items="items"
    :page="page"
    :total-pages="3"
    @update:page="page = $event"
  />
</template>
