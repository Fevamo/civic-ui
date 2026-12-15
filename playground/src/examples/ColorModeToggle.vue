<script setup>
import { ColorModeToggle } from 'civic-ui'
</script>

<template>
  <div class="demo-stack">
    <div class="demo-cluster">
      <ColorModeToggle />
      <ColorModeToggle show-label />
    </div>
    <p class="demo-note">
      The toggle writes <code>data-cui-mode</code> on the document element and remembers the choice in
      localStorage. Both toggles here stay in sync, and so does the one in the page header.
    </p>
  </div>
</template>
