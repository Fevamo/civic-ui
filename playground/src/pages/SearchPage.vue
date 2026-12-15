<script setup>
// One search across everything the playground documents: components,
// sections and guides. The term lives in the URL (?q=), so a result page can
// be shared and the back button works.
import { computed, ref, watch } from 'vue'
import { EmptyState, SearchField } from 'civic-ui'
import { navigate, query } from '../router'
import { searchEntries } from '../data/catalog'

const termFromUrl = () => new URLSearchParams(query.value).get('q') ?? ''
const term = ref(termFromUrl())

// A link to /search?q=... (or the back button) updates the field.
watch(query, () => {
  term.value = termFromUrl()
})

const results = computed(() => searchEntries(term.value))
const groups = computed(() =>
  ['Component', 'Layout', 'Section', 'Guide']
    .map((kind) => ({ kind, items: results.value.filter((item) => item.kind === kind) }))
    .filter((group) => group.items.length)
)

function submit() {
  navigate(`/search?q=${encodeURIComponent(term.value.trim())}`)
}
</script>

<template>
  <div>
    <header class="pg-page-header">
      <h1>Search</h1>
      <p class="pg-lead">Find a component, a section or a guide by name or by what it does.</p>
    </header>

    <div class="pg-filter">
      <SearchField
        v-model="term"
        label="Search the documentation"
        placeholder="Search components, sections and guides"
        @search="submit"
      />
    </div>

    <p class="pg-filter-count" aria-live="polite">
      <template v-if="!term.trim()">Type a word to search.</template>
      <template v-else-if="results.length">
        {{ results.length }} {{ results.length === 1 ? 'result' : 'results' }} for "{{ term.trim() }}"
      </template>
      <template v-else>No results for "{{ term.trim() }}".</template>
    </p>

    <section
      v-for="group in groups"
      :key="group.kind"
      class="pg-group"
      :aria-labelledby="`search-${group.kind}`"
    >
      <h2 :id="`search-${group.kind}`">{{ group.kind === 'Guide' ? 'Guides' : `${group.kind}s` }}</h2>
      <div class="pg-rows">
        <a v-for="item in group.items" :key="item.href" :href="item.href" class="pg-row">
          <span class="pg-row__name">{{ item.name }}</span>
          <span class="pg-row__text">{{ item.text }}</span>
        </a>
      </div>
    </section>

    <EmptyState
      v-if="term.trim() && !results.length"
      title="No matches"
      text="Try a shorter word, or browse the components and sections."
      icon="search"
    />
  </div>
</template>
