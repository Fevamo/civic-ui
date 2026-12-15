<script setup>
import { ref } from 'vue'
import { Select } from 'civic-ui'

const office = ref('')
const options = [
  { value: 'building', label: 'Building office' },
  { value: 'traffic', label: 'Traffic office' },
  { value: 'registry', label: 'Registry office' },
  { value: 'waste', label: 'Waste management' }
]
</script>

<template>
  <div class="demo-stack demo-column">
    <Select v-model="office" label="Office" placeholder="Choose an office" :options="options" required />
    <Select
      v-model="office"
      label="Office with error"
      :options="options"
      error="Choose the office that handles your request."
    />
  </div>
</template>
