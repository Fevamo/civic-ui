<script setup>
import { ref } from 'vue'
import { TextInput } from 'civic-ui'

const name = ref('')
const message = ref('')
const email = ref('')
</script>

<template>
  <div class="demo-stack demo-column">
    <TextInput v-model="name" label="Full name" autocomplete="name" required />
    <TextInput
      v-model="email"
      label="Email"
      type="email"
      autocomplete="email"
      hint="We only use this address to answer your request."
      placeholder="name@example.org"
    />
    <TextInput v-model="email" label="Email with error" type="email" error="Enter a valid email address." />
    <TextInput v-model="message" label="Message" multiline :rows="4" hint="Up to 2,000 characters." />
    <TextInput v-model="name" label="Floating label" floating />
  </div>
</template>
