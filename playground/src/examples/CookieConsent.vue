<script setup>
import { ref } from 'vue'
import { AppButton, CookieConsent } from 'civic-ui'

const open = ref(false)
</script>

<template>
  <div>
    <AppButton @click="open = true">Show cookie banner</AppButton>
    <CookieConsent v-model="open" />
  </div>
</template>
