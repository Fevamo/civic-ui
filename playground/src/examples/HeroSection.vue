<script setup>
import { HeroSection } from 'civic-ui'
</script>

<template>
  <HeroSection
    background="primary"
    title="A city that works for everyone"
    text="Apply for permits, book appointments and follow council decisions, all in one place."
    image="/media/town-hall.jpg"
    image-alt="The town hall of Nordholm at dusk"
    :primary-action="{ label: 'Book an appointment', href: '#' }"
    :secondary-action="{ label: 'Browse services', href: '#' }"
  />
</template>
