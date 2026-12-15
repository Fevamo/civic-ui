<script setup>
import { ref } from 'vue'
import { AppButton, Lightbox } from 'civic-ui'

const open = ref(false)
const index = ref(0)
const images = [
  { src: '/media/town-hall.jpg', alt: 'The town hall of Nordholm', caption: 'The town hall, built in 1936' },
  { src: '/media/library.jpg', alt: 'The reading room of the public library', caption: 'The reading room' },
  { src: '/media/park.jpg', alt: 'A path through the municipal park', caption: 'The municipal park' }
]
</script>

<template>
  <div>
    <AppButton @click="open = true">Open the gallery</AppButton>
    <Lightbox v-model="open" v-model:index="index" :images="images" />
  </div>
</template>
