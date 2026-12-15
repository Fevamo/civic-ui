<script setup>
import { ref } from 'vue'
import { AppButton, InputGroup } from 'civic-ui'

const amount = ref('')
const code = ref('ND-2026-')
</script>

<template>
  <div class="demo-stack demo-column">
    <InputGroup label="Fee">
      <template #prepend>€</template>
      <template #default="{ id }">
        <input :id="id" v-model="amount" inputmode="decimal" placeholder="0.00" />
      </template>
    </InputGroup>

    <InputGroup label="Reference number">
      <template #default="{ id }">
        <input :id="id" v-model="code" />
      </template>
      <template #append>
        <AppButton size="sm" variant="ghost">Search</AppButton>
      </template>
    </InputGroup>
  </div>
</template>
