<template>
  <div class="demo-column">
    <StatusDot status="online" label="Online" pulse />
    <StatusDot status="away" label="Away" />
    <StatusDot status="busy" label="Busy" />
    <StatusDot status="offline" label="Offline" />
    <StatusDot status="warning" label="Needs attention" />
  </div>
</template>

<script setup>
import { StatusDot } from 'civic-ui'
</script>
