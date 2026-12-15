<script setup>
import { AppButton } from 'civic-ui'
</script>

<template>
  <div>
    <header class="pg-page-header">
      <h1>Page not found</h1>
      <p class="pg-lead">This page does not exist. The catalog and the guides are still one click away.</p>
    </header>
    <div class="pg-actions">
      <AppButton href="/components">Browse components</AppButton>
      <AppButton variant="outline" href="/docs">Read the documentation</AppButton>
    </div>
  </div>
</template>
