<script setup>
import { StepsSection } from 'civic-ui'
</script>

<template>
  <StepsSection
    eyebrow="Apply"
    title="A permit in four steps"
    intro="Most applications are decided within five working days."
    layout="list"
    marker="number"
    :steps="[
      { title: 'Check your zone', text: 'Enter your address in the zone map.' },
      { title: 'Fill in the form', text: 'You need your ID and the vehicle registration.' },
      { title: 'Upload documents', text: 'PDF or JPG, up to 5 MB per file.' },
      { title: 'Pay the fee', text: '€30 per year, paid by card or transfer.' }
    ]"
    :action="{ label: 'Start the application', href: '#' }"
  />
</template>
