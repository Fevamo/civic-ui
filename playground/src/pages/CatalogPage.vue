<script setup>
import { computed, ref } from 'vue'
import { EmptyState, SearchField } from 'civic-ui'
import { entriesOf, groupsOf } from '../data/catalog'

const props = defineProps({
  kind: { type: String, default: 'component' } // 'component' | 'section'
})

const query = ref('')
const noun = computed(() => (props.kind === 'section' ? 'sections' : 'components'))
const allEntries = computed(() => entriesOf(props.kind))
const total = computed(() => allEntries.value.length)

const groups = computed(() => {
  const needle = query.value.trim().toLowerCase()
  if (!needle) return groupsOf(props.kind)
  const match = (entry) => `${entry.name} ${entry.summary}`.toLowerCase().includes(needle)
  return groupsOf(props.kind)
    .map((group) => ({ ...group, entries: group.entries.filter(match) }))
    .filter((group) => group.entries.length)
})

const shown = computed(() => groups.value.reduce((sum, group) => sum + group.entries.length, 0))
</script>

<template>
  <div>
    <header class="pg-page-header">
      <h1>{{ kind === 'section' ? 'Sections' : 'Components' }}</h1>
      <p class="pg-lead">
        {{
          kind === 'section'
            ? 'Page-ready blocks assembled from the components, each with a live example and its API.'
            : 'Every component the library exports, with a live example, its source and a generated API reference.'
        }}
      </p>
    </header>

    <div class="pg-filter">
      <SearchField v-model="query" :label="`Filter ${noun}`" placeholder="Search by name" size="sm" />
    </div>
    <p class="pg-filter-count">
      {{ query.trim() ? `${shown} of ${total} ${noun}` : `${total} ${noun}` }}
    </p>

    <section v-for="group in groups" :key="group.key" class="pg-group" :aria-labelledby="`group-${group.key}`">
      <h2 v-if="group.label" :id="`group-${group.key}`">{{ group.label }}</h2>
      <div class="pg-rows">
        <a v-for="entry in group.entries" :key="entry.name" :href="entry.href" class="pg-row">
          <span class="pg-row__name">{{ entry.name }}</span>
          <span class="pg-row__text">{{ entry.summary }}</span>
        </a>
      </div>
    </section>

    <EmptyState
      v-if="!groups.length"
      title="No matches"
      text="Try a shorter search term, or browse the full list."
      icon="search"
    />
  </div>
</template>
