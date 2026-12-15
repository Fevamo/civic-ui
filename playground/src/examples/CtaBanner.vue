<script setup>
import { CtaBanner } from 'civic-ui'
</script>

<template>
  <CtaBanner
    background="primary"
    title="The housing register is open"
    text="Register once and apply for every affordable flat in Nordholm."
    :action="{ label: 'Register now', href: '#' }"
    :secondary-action="{ label: 'How it works', href: '#' }"
  />
</template>
