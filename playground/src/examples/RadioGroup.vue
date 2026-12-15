<script setup>
import { ref } from 'vue'
import { RadioGroup } from 'civic-ui'

const channel = ref('email')
const options = [
  { value: 'email', label: 'Email' },
  { value: 'phone', label: 'Phone' },
  { value: 'post', label: 'Post' }
]
</script>

<template>
  <div class="demo-stack demo-column">
    <RadioGroup v-model="channel" legend="How should we reply?" :options="options" hint="Pick one channel." />
    <RadioGroup
      v-model="channel"
      legend="How should we reply?"
      :options="options"
      required
      error="Choose a channel so we can answer."
    />
  </div>
</template>
