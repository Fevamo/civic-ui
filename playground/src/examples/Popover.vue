<script setup>
import { AppButton, Popover } from 'civic-ui'
</script>

<template>
  <Popover title="What counts as bulky waste?">
    <template #trigger>
      <AppButton variant="outline">Bulky waste</AppButton>
    </template>
    <p>Furniture, mattresses and large appliances. Collection is free once per year.</p>
    <p>Book at least two weeks in advance.</p>
  </Popover>
</template>
