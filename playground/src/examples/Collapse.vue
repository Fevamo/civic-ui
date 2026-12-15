<script setup>
import { ref } from 'vue'
import { Collapse } from 'civic-ui'

const open = ref(false)
</script>

<template>
  <div class="demo-stack">
    <Collapse v-model="open" label="Payment details">
      Transfers arrive within one to three working days. Card payments are booked immediately.
    </Collapse>
    <p class="demo-note">The panel is {{ open ? 'open' : 'closed' }} and the button reports it with <code>aria-expanded</code>.</p>
  </div>
</template>
