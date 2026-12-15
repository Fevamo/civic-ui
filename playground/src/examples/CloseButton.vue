<script setup>
import { ref } from 'vue'
import { AppButton, CloseButton } from 'civic-ui'

const closed = ref(false)
</script>

<template>
  <div class="demo-stack">
    <div v-if="!closed" class="demo-box demo-cluster">
      <span>Your draft has been saved.</span>
      <CloseButton label="Dismiss message" @click="closed = true" />
    </div>
    <AppButton v-else size="sm" variant="outline" @click="closed = false">Show the message again</AppButton>

    <div class="demo-box demo-box--dark demo-cluster">
      <span>Dark surface</span>
      <CloseButton label="Dismiss message" dark />
    </div>
  </div>
</template>
