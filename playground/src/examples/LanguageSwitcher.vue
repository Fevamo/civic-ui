<script setup>
import { LanguageSwitcher } from 'civic-ui'

const languages = [
  { code: 'de', label: 'Deutsch', href: '#', lang: 'de' },
  { code: 'en', label: 'English', href: '#', lang: 'en' }
]
</script>

<template>
  <LanguageSwitcher :languages="languages" current="en" aria-label="Language" />
</template>
