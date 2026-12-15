<script setup>
import { ref } from 'vue'
import { AppButton, ButtonGroup, SearchField, Toolbar } from 'civic-ui'

const query = ref('')
</script>

<template>
  <Toolbar>
    <template #start>
      <SearchField v-model="query" label="Search services" placeholder="Search services" size="sm" />
    </template>
    <template #end>
      <ButtonGroup aria-label="Sort order">
        <AppButton size="sm" variant="outline">Newest</AppButton>
        <AppButton size="sm" variant="outline">A to Z</AppButton>
      </ButtonGroup>
    </template>
  </Toolbar>
</template>
