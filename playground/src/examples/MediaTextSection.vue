<script setup>
import { MediaTextSection } from 'civic-ui'
</script>

<template>
  <MediaTextSection
    eyebrow="The building office"
    title="Permits, plans and advice in one place"
    text="The building office reviews every application within four weeks and publishes its decisions with the supporting documents."
    image="/media/town-hall.jpg"
    image-alt="The entrance of the town hall"
    :action="{ label: 'Building services', href: '#' }"
  />
</template>
