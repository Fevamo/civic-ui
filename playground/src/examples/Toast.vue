<script setup>
import { Toast } from 'civic-ui'
</script>

<template>
  <div class="demo-column">
    <Toast variant="success" title="Saved">Your changes are live.</Toast>
    <Toast variant="info" title="Export queued">You will get an email when it is ready.</Toast>
    <Toast variant="danger" title="Upload failed">The file is larger than 10 MB.</Toast>
    <p class="demo-note">
      A toast is normally pushed through <code>useToast()</code> and rendered once by
      <code>ToastContainer</code>; this is the presentational component on its own.
    </p>
  </div>
</template>
