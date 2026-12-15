<script setup>
// A full-page demo for layout components: they own the page, so they render
// without the documentation chrome and provide the only main landmark.
defineProps({
  entry: { type: Object, required: true }
})
</script>

<template>
  <div class="pg-standalone">
    <component :is="entry.demo" />
  </div>
</template>
