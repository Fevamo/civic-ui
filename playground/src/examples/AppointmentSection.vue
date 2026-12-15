<script setup>
import { AppointmentSection } from 'civic-ui'

const methods = [
  { label: 'Call the service desk', href: 'tel:+4912345678' },
  { label: 'Write an email', href: 'mailto:service@nordholm.example' }
]
</script>

<template>
  <AppointmentSection
    eyebrow="Building office"
    title="Request an appointment"
    intro="Tell us what you need and we will confirm a time within one working day."
    :contact-methods="methods"
    privacy-text="We use your details only to answer this request."
    privacy-link-label="Privacy notice"
    privacy-href="#"
    :message-max-length="2000"
  />
</template>
