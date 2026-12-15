<script setup>
import { AlertBanner } from 'civic-ui'
</script>

<template>
  <AlertBanner
    variant="warning"
    text="The building office is closed on 24 December. Online applications stay available."
    :action="{ label: 'Opening hours', href: '#' }"
    :dismissible="false"
  />
</template>
