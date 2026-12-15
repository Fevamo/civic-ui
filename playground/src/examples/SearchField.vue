<script setup>
import { ref } from 'vue'
import { SearchField } from 'civic-ui'

const query = ref('')
const submitted = ref('')

function onSearch(value) {
  submitted.value = value
}
</script>

<template>
  <div class="demo-stack demo-column">
    <SearchField
      v-model="query"
      label="Search the service catalogue"
      placeholder="Search services"
      @search="onSearch"
    />
    <p class="demo-note">{{ submitted ? `Searched for “${submitted}”` : 'Press Enter to search.' }}</p>
  </div>
</template>
