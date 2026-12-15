<script setup>
import { SvgImage } from 'civic-ui'
</script>

<template>
  <div class="demo-grid">
    <div class="demo-box">
      <SvgImage src="/media/crest.svg" alt="The Nordholm city crest" :width="96" :height="96" />
    </div>
    <div class="demo-box demo-box--dark">
      <SvgImage src="/media/crest.svg" alt="The Nordholm city crest" :width="96" :height="96" contrast="auto" />
    </div>
    <div class="demo-box demo-box--dark">
      <SvgImage src="/media/crest.svg" alt="The Nordholm city crest" :width="96" :height="96" contrast="theme" />
    </div>
  </div>
</template>
