<script setup>
import { computed } from 'vue'
import GettingStarted from '../docs/GettingStarted.vue'
import Theming from '../docs/Theming.vue'
import Accessibility from '../docs/Accessibility.vue'
import Security from '../docs/Security.vue'
import Composables from '../docs/Composables.vue'

const props = defineProps({
  guide: { type: Object, required: true }
})

const pages = { GettingStarted, Theming, Accessibility, Security, Composables }
const page = computed(() => pages[props.guide.page])
</script>

<template>
  <div>
    <header class="pg-page-header">
      <h1>{{ guide.title }}</h1>
      <p class="pg-lead">{{ guide.summary }}</p>
    </header>
    <article class="pg-prose">
      <component :is="page" />
    </article>
  </div>
</template>
