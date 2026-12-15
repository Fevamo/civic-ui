<script setup>
import { FaqSection } from 'civic-ui'

const items = [
  {
    question: 'When is the building office open?',
    answer: 'Monday to Thursday from 8:30 to 16:00, Friday from 8:30 to 12:00.'
  },
  {
    question: 'Do I need an appointment?',
    answer: 'Appointments are recommended for building applications and can be booked online.'
  },
  {
    question: 'How long does a permit take?',
    answer: 'Most resident parking permits are decided within five working days.'
  }
]
</script>

<template>
  <FaqSection
    eyebrow="Service information"
    title="Frequently asked questions"
    intro="Short answers to the questions the service desk hears most often."
    :items="items"
  />
</template>
