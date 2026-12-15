<script setup>
import { RelatedLinks } from 'civic-ui'
</script>

<template>
  <RelatedLinks
    title="Related services"
    :links="[
      { label: 'Visitor parking passes', href: '#', text: 'Day passes for guests and tradespeople.' },
      { label: 'Parking zone map', href: '#', text: 'Find your zone and the nearest car park.' },
      { label: 'Appeal a parking fine', href: '#', text: 'Object within four weeks of the notice.' }
    ]"
  />
</template>
