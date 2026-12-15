<script setup>
import { computed, ref } from 'vue'
import { AppButton, ButtonGroup, EmptyState, getResolvedColorMode } from 'civic-ui'
import ApiReference from '../components/ApiReference.vue'
import CodeBlock from '../components/CodeBlock.vue'
import { groupLabel } from '../data/catalog'

const props = defineProps({
  entry: { type: Object, required: true }
})

// Match the page: the browser checks run every page in light and dark, so a
// dark page also exercises the example in dark mode. The stage buttons still
// switch it independently.
const previewMode = ref(getResolvedColorMode() === 'dark' ? 'dark' : 'light')
const isSection = computed(() => props.entry.kind === 'section')
const kindLabel = computed(() => {
  if (props.entry.kind === 'section') return 'Page section'
  if (props.entry.kind === 'layout') return 'Layout component'
  return `Component in ${groupLabel(props.entry)}`
})

</script>

<template>
  <div class="pg-detail">
    <header class="pg-page-header">
      <p class="pg-kicker">{{ kindLabel }}</p>
      <h1>{{ entry.name }}</h1>
      <p class="pg-lead">{{ entry.summary }}</p>
    </header>

    <div class="pg-stage docs-detail-preview" :class="{ 'pg-stage--section': isSection }">
      <div class="pg-stage__bar">
        <span class="pg-stage__label">Live preview</span>
        <ButtonGroup aria-label="Preview color mode">
          <AppButton
            size="sm"
            :variant="previewMode === 'light' ? 'primary' : 'ghost'"
            @click="previewMode = 'light'"
          >
            Light
          </AppButton>
          <AppButton
            size="sm"
            :variant="previewMode === 'dark' ? 'primary' : 'ghost'"
            @click="previewMode = 'dark'"
          >
            Dark
          </AppButton>
        </ButtonGroup>
      </div>
      <div class="pg-stage__preview" :data-cui-mode="previewMode">
        <div v-if="entry.kind === 'layout'" class="docs-detail-preview__stage">
          <iframe
            class="pg-frame"
            :src="`/demo/${entry.name}?mode=${previewMode}`"
            :title="`${entry.name} live demo`"
          ></iframe>
          <p class="pg-detail__note">
            A layout component needs the whole page, so it runs in the frame above.
            <a :href="`/demo/${entry.name}?mode=${previewMode}`" target="_blank" rel="noopener noreferrer">
              Open the full-page demo<span class="cui-visually-hidden"> (opens in a new tab)</span>
            </a>
          </p>
        </div>
        <div v-else class="docs-detail-preview__stage">
          <component :is="entry.demo" v-if="entry.demo" />
          <EmptyState v-else title="No live example yet" text="The API below is still generated from the source." />
        </div>
      </div>
    </div>

    <CodeBlock v-if="entry.source" :code="entry.source" />

    <ApiReference :entry="entry" />
  </div>
</template>
