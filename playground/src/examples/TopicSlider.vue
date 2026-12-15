<script setup>
import { TopicSlider } from 'civic-ui'

const items = [
  {
    title: 'Housing',
    text: 'Register once, apply for every affordable flat.',
    image: '/media/town-hall.jpg',
    href: '#',
    linkLabel: 'Housing services'
  },
  {
    title: 'Mobility',
    text: 'Parking, buses and safe routes across the city.',
    image: '/media/park.jpg',
    href: '#',
    linkLabel: 'Mobility services'
  },
  {
    title: 'Culture',
    text: 'The library, the archive and what is on this month.',
    image: '/media/library.jpg',
    href: '#',
    linkLabel: 'Culture and events'
  }
]
</script>

<template>
  <TopicSlider title="Explore Nordholm" :items="items" />
</template>
