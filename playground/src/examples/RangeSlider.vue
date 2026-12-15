<script setup>
import { ref } from 'vue'
import { RangeSlider } from 'civic-ui'

const budget = ref(35)
</script>

<template>
  <div class="demo-column">
    <RangeSlider v-model="budget" :min="0" :max="100" :step="5" label="Funding share" :value-text="(value) => value + '%'" />
    <p class="demo-note">Selected: {{ budget }}%</p>
  </div>
</template>
