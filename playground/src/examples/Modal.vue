<script setup>
import { ref } from 'vue'
import { AppButton, Modal } from 'civic-ui'

const open = ref(false)
</script>

<template>
  <div>
    <AppButton @click="open = true">Book an appointment</AppButton>

    <Modal v-model="open" title="Book an appointment" size="sm">
      <p>The building office is open Monday to Thursday, 8:30 to 16:00.</p>
      <p>Bring your ID and the reference number of your application.</p>
      <template #footer>
        <AppButton variant="outline" @click="open = false">Cancel</AppButton>
        <AppButton @click="open = false">Confirm</AppButton>
      </template>
    </Modal>
  </div>
</template>
