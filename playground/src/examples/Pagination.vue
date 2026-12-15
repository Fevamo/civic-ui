<script setup>
import { ref } from 'vue'
import { Pagination } from 'civic-ui'

const page = ref(4)
</script>

<template>
  <div class="demo-stack">
    <Pagination v-model="page" :total="12" />
    <p class="demo-note">Page {{ page }} of 12</p>
  </div>
</template>
