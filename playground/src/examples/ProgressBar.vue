<script setup>
import { ProgressBar } from 'civic-ui'
</script>

<template>
  <div class="demo-stack">
    <ProgressBar :value="42" label="Applications reviewed" show-value />
    <ProgressBar :value="72" variant="success" label="Budget allocated" show-value />
    <ProgressBar :value="88" variant="warning" label="Storage used" show-value striped />
    <ProgressBar :value="18" variant="danger" label="Quota" show-value />
  </div>
</template>
