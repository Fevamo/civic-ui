<script setup>
import { Carousel } from 'civic-ui'
</script>

<template>
  <Carousel :slide-count="3" aria-label="Council priorities">
    <div class="demo-slide">
      <h2>Affordable housing</h2>
      <p>Twelve hundred new homes by 2030, half of them permanently affordable.</p>
    </div>
    <div class="demo-slide">
      <h2>Safe streets</h2>
      <p>Lower speed limits around every school and new crossings at twelve junctions.</p>
    </div>
    <div class="demo-slide">
      <h2>Open government</h2>
      <p>Every council decision published with its documents within five working days.</p>
    </div>
  </Carousel>
</template>
