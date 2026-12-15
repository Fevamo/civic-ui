<script setup>
import { ref } from 'vue'
import { TagInput } from 'civic-ui'

const tags = ref(['parks', 'roads'])
</script>

<template>
  <div class="demo-column">
    <TagInput
      v-model="tags"
      label="Topics"
      hint="Press Enter to add a topic. At most five."
      :max-tags="5"
      :max-length="24"
    />
    <p class="demo-note">Tags: {{ tags.join(', ') || 'none' }}</p>
  </div>
</template>
