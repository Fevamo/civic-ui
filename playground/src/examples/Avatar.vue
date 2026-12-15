<script setup>
import { Avatar } from 'civic-ui'
</script>

<template>
  <div class="demo-stack">
    <div class="demo-cluster">
      <Avatar name="Ada Lovelace" size="sm" />
      <Avatar name="Chidi Okafor" />
      <Avatar name="Fatima Al-Sayed" size="lg" status="online" />
      <Avatar name="Jonas Weber" size="xl" shape="square" status="away" />
    </div>
    <p class="demo-note">
      Without a photo the initials are rendered; a broken image falls back to them too. Decorative
      avatars take <code>decorative</code>, so the name next to them is not read twice.
    </p>
  </div>
</template>
