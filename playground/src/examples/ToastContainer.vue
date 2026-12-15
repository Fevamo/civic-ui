<script setup>
import { AppButton, ToastContainer, useToast } from 'civic-ui'

const toast = useToast()
</script>

<template>
  <div class="demo-stack">
    <div class="demo-cluster">
      <AppButton @click="toast.success('Your changes are live.')">Success</AppButton>
      <AppButton variant="outline" @click="toast.info('The export is queued.')">Info</AppButton>
      <AppButton variant="outline" @click="toast.warning('Some documents are still missing.')">Warning</AppButton>
      <AppButton variant="danger" @click="toast.danger('The upload failed.')">Danger</AppButton>
    </div>
    <p class="demo-note">
      Mount <code>ToastContainer</code> once near the app root, then call <code>useToast()</code> from
      anywhere. Danger and warning toasts stay until they are dismissed.
    </p>
    <ToastContainer position="bottom-right" />
  </div>
</template>
