<script setup>
import { ref } from 'vue'
import { Checkbox } from 'civic-ui'

const accepted = ref(false)
const topics = ref(['housing'])
</script>

<template>
  <div class="demo-stack">
    <Checkbox v-model="accepted" label="I confirm that the information is correct" required />

    <fieldset class="demo-column" style="border: 0; padding: 0">
      <legend class="demo-note" style="margin-bottom: 0.8rem">Send me updates about</legend>
      <Checkbox v-model="topics" value="housing" label="Housing" />
      <Checkbox v-model="topics" value="transport" label="Transport" />
      <Checkbox v-model="topics" value="culture" label="Culture and events" hint="At most one email per month." />
    </fieldset>

    <p class="demo-note">Selected: {{ topics.join(', ') || 'none' }}</p>
  </div>
</template>
