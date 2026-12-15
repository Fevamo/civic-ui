<script setup>
import { ref } from 'vue'
import { AppButton, BackToTop } from 'civic-ui'

const show = ref(false)
</script>

<template>
  <div class="demo-stack">
    <p class="demo-note">
      The button is fixed to the viewport corner and appears after the page has scrolled past
      <code>threshold</code>. It jumps instead of scrolling when reduced motion is requested.
    </p>
    <div>
      <AppButton size="sm" variant="outline" @click="show = !show">
        {{ show ? 'Hide' : 'Show' }} the button
      </AppButton>
    </div>
    <BackToTop v-if="show" :threshold="0" />
  </div>
</template>
