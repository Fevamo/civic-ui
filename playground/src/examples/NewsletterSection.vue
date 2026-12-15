<script setup>
import { ref } from 'vue'
import { NewsletterSection } from 'civic-ui'

const sent = ref(false)
</script>

<template>
  <div>
    <NewsletterSection
      title="The Nordholm briefing"
      text="One email a month with council decisions, new services and events."
      label="Email address"
      placeholder="name@example.org"
      submit-label="Subscribe"
      @submit="sent = true"
    />
    <p v-if="sent" class="demo-note" style="padding: 0 2.4rem 2.4rem">Subscription started, check your inbox.</p>
  </div>
</template>
