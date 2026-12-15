<script setup>
import { TeaserGrid } from 'civic-ui'

const items = [
  {
    title: 'Housing',
    text: 'Affordable flats, the housing register and help with rent.',
    image: '/media/town-hall.jpg',
    href: '#'
  },
  {
    title: 'Mobility',
    text: 'Parking, public transport and safe routes for cycling.',
    image: '/media/park.jpg',
    href: '#'
  },
  {
    title: 'Culture',
    text: 'The library, the archive and events in the town hall.',
    image: '/media/library.jpg',
    href: '#'
  }
]
</script>

<template>
  <TeaserGrid
    eyebrow="Services"
    title="What do you need today?"
    intro="The three most used services in Nordholm."
    :items="items"
  />
</template>
