<script setup>
import { computed } from 'vue'
import { groupsOf, guides } from '../data/catalog'

const props = defineProps({
  kind: { type: String, default: 'docs' }, // 'docs' | 'component' | 'section'
  active: { type: String, default: '' }
})

const groups = computed(() => (props.kind === 'docs' ? [] : groupsOf(props.kind)))
</script>

<template>
  <div class="pg-sidebar">
    <details class="pg-nav" open>
      <summary>Browse</summary>

      <nav class="pg-sidebar__inner" :aria-label="kind === 'docs' ? 'Documentation' : 'Catalog'">
        <template v-if="kind === 'docs'">
          <p class="pg-nav__heading">Guides</p>
          <a
            v-for="guide in guides"
            :key="guide.slug"
            :href="`/docs/${guide.slug}`"
            class="pg-nav__link"
            :aria-current="guide.slug === active ? 'page' : undefined"
          >
            {{ guide.title }}
          </a>
        </template>

        <template v-else>
          <a
            :href="kind === 'section' ? '/sections' : '/components'"
            class="pg-nav__link pg-nav__link--all"
            :aria-current="!active ? 'page' : undefined"
          >
            All {{ kind === 'section' ? 'sections' : 'components' }}
          </a>

          <template v-for="group in groups" :key="group.key">
            <p v-if="group.label" class="pg-nav__heading">{{ group.label }}</p>
            <a
              v-for="entry in group.entries"
              :key="entry.name"
              :href="entry.href"
              class="pg-nav__link"
              :aria-current="entry.name === active ? 'page' : undefined"
            >
              {{ entry.name }}
            </a>
          </template>

        </template>
      </nav>
    </details>
  </div>
</template>
