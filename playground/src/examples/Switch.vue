<script setup>
import { ref } from 'vue'
import { Switch } from 'civic-ui'

const updates = ref(true)
const sms = ref(false)
</script>

<template>
  <div class="demo-stack demo-column">
    <Switch v-model="updates" label="Email updates" hint="A short summary after every council meeting." />
    <Switch v-model="sms" label="SMS reminders" hint="Only for appointments you booked." />
  </div>
</template>
