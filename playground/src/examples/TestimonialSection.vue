<script setup>
import { TestimonialSection } from 'civic-ui'

const items = [
  {
    quote: 'The permit took four minutes. I did not have to print anything or call anyone.',
    name: 'Mara Özdemir',
    role: 'Resident',
    rating: 5
  },
  {
    quote: 'Clear forms, and a confirmation that actually tells you what happens next.',
    name: 'Jonas Weber',
    role: 'Local journalist',
    rating: 4
  },
  {
    quote: 'I found the opening hours and the right room without searching for long.',
    name: 'Fatima Al-Sayed',
    role: 'Resident',
    rating: 5
  }
]
</script>

<template>
  <TestimonialSection
    eyebrow="Feedback"
    title="What residents say"
    :items="items"
    layout="grid"
  />
</template>
