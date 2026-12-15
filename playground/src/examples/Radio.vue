<script setup>
import { ref } from 'vue'
import { Radio } from 'civic-ui'

const contact = ref('email')
</script>

<template>
  <div class="demo-stack">
    <fieldset class="demo-column" style="border: 0; padding: 0">
      <legend class="demo-note" style="margin-bottom: 0.8rem">Preferred contact</legend>
      <Radio v-model="contact" name="contact" value="email" label="Email" />
      <Radio v-model="contact" name="contact" value="phone" label="Phone" />
      <Radio v-model="contact" name="contact" value="post" label="Post" hint="Replies take up to five working days." />
    </fieldset>
    <p class="demo-note">Chosen: {{ contact }}</p>
  </div>
</template>
