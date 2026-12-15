<script setup>
import { AppButton } from 'civic-ui'
</script>

<template>
  <div class="demo-stack">
    <div class="demo-cluster">
      <AppButton>Save changes</AppButton>
      <AppButton variant="accent">Apply now</AppButton>
      <AppButton variant="outline">Learn more</AppButton>
      <AppButton variant="ghost">Cancel</AppButton>
      <AppButton variant="danger">Delete</AppButton>
    </div>

    <div class="demo-cluster">
      <AppButton size="sm">Small</AppButton>
      <AppButton>Medium</AppButton>
      <AppButton size="lg">Large</AppButton>
      <AppButton href="#" new-tab>External link</AppButton>
      <AppButton loading>Loading</AppButton>
    </div>
  </div>
</template>
