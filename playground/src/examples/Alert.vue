<script setup>
import { ref } from 'vue'
import { Alert, AppButton } from 'civic-ui'

const dismissed = ref(false)
</script>

<template>
  <div class="demo-stack">
    <Alert variant="info" title="Opening hours changed">
      The building office now opens at 8:30 from Monday to Thursday.
    </Alert>
    <Alert variant="success" title="Application received">
      You will get a confirmation by email within one working day.
    </Alert>
    <Alert v-if="!dismissed" variant="warning" title="Missing document" dismissible @dismiss="dismissed = true">
      Please upload a copy of your ID to finish the application.
    </Alert>
    <AppButton v-else size="sm" variant="outline" @click="dismissed = false">Show the warning again</AppButton>
  </div>
</template>
