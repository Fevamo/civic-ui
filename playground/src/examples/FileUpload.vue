<script setup>
import { ref } from 'vue'
import { FileUpload } from 'civic-ui'

const files = ref([])
</script>

<template>
  <FileUpload
    v-model="files"
    label="Supporting documents"
    hint="PDF or JPG, up to 5 MB each, at most three files."
    accept=".pdf,.jpg,.jpeg"
    :max-size="5 * 1024 * 1024"
    :max-files="3"
  />
</template>
