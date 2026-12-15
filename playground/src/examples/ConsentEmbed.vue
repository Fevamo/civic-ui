<script setup>
import { ConsentEmbed } from 'civic-ui'
</script>

<template>
  <ConsentEmbed
    provider="youtube"
    video-id="aqz-KE-bpKQ"
    title="Big Buck Bunny, a short animated film"
    poster="/media/library.jpg"
    consent-text="The video loads from YouTube. Nothing is requested until you load it."
    load-label="Load the video"
  />
</template>
