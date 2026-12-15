<script setup>
import { PageIntro } from 'civic-ui'
</script>

<template>
  <PageIntro
    kicker="Service"
    title="Resident parking permits"
    text="Park in your zone without a time limit. Apply online, renew once a year, and add visitor passes at any time."
    :action="{ label: 'Apply now', href: '#' }"
    align="left"
  />
</template>
