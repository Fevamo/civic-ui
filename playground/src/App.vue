<script setup>
import { computed, watchEffect } from 'vue'
import { AppButton, ColorModeToggle, SiteFooter, SiteHeader } from 'civic-ui'
import { route } from './router'
import { byName, guideFor } from './data/catalog'
import CatalogSidebar from './components/CatalogSidebar.vue'
import HomePage from './pages/HomePage.vue'
import CatalogPage from './pages/CatalogPage.vue'
import DetailPage from './pages/DetailPage.vue'
import DocsPage from './pages/DocsPage.vue'
import DocPage from './pages/DocPage.vue'
import SearchPage from './pages/SearchPage.vue'
import NotFoundPage from './pages/NotFoundPage.vue'
import DemoPage from './pages/DemoPage.vue'

const version = typeof document === 'undefined' ? '' : (document.querySelector('meta[name="civic-ui-version"]')?.content ?? '')

const navItems = computed(() => [
  { label: 'Docs', href: '/docs', active: ['docs', 'doc'].includes(route.value.name) },
  { label: 'Components', href: '/components', active: route.value.path.startsWith('/components') },
  { label: 'Sections', href: '/sections', active: route.value.path.startsWith('/sections') }
])

const isStandalone = computed(() => route.value.name === 'demo')
const hasSidebar = computed(() => !['home', 'not-found', 'demo'].includes(route.value.name))
const sidebarKind = computed(() => (['docs', 'doc'].includes(route.value.name) ? 'docs' : route.value.kind))

const page = computed(() => {
  const r = route.value
  if (r.name === 'home') return HomePage
  if (r.name === 'catalog') return CatalogPage
  if (r.name === 'detail') return byName.has(r.slug) ? DetailPage : NotFoundPage
  if (r.name === 'docs') return DocsPage
  if (r.name === 'doc') return guideFor(r.slug) ? DocPage : NotFoundPage
  if (r.name === 'search') return SearchPage
  if (r.name === 'demo') return byName.has(r.slug) ? DemoPage : NotFoundPage
  return NotFoundPage
})

const pageProps = computed(() => {
  const r = route.value
  if (r.name === 'catalog') return { kind: r.kind }
  if (r.name === 'detail') return { entry: byName.get(r.slug) }
  if (r.name === 'doc') return { guide: guideFor(r.slug) }
  if (r.name === 'demo') return { entry: byName.get(r.slug) }
  return {}
})

watchEffect(() => {
  if (typeof document === 'undefined') return
  const r = route.value
  let title = 'Civic UI: accessible components for public services'
  if (r.name === 'catalog') title = `${r.kind === 'section' ? 'Sections' : 'Components'} | Civic UI`
  if (r.name === 'docs') title = 'Documentation | Civic UI'
  if (r.name === 'doc') title = `${guideFor(r.slug)?.title ?? 'Documentation'} | Civic UI`
  if (r.name === 'search') title = 'Search | Civic UI'
  if (r.name === 'detail') title = `${byName.get(r.slug)?.name ?? 'Not found'} | Civic UI`
  if (r.name === 'demo') title = `${byName.get(r.slug)?.name ?? 'Demo'} demo | Civic UI`
  if (r.name === 'not-found') title = 'Page not found | Civic UI'
  document.title = title
})

const footerColumns = [
  {
    title: 'Explore',
    links: [
      { label: 'Documentation', href: '/docs' },
      { label: 'Components', href: '/components' },
      { label: 'Sections', href: '/sections' },
      { label: 'Search', href: '/search' }
    ]
  },
  {
    title: 'Project',
    links: [
      { label: 'GitHub', href: 'https://github.com/fevamo/civic-ui', newTab: true },
      { label: 'npm', href: 'https://www.npmjs.com/package/civic-ui', newTab: true },
      { label: 'Changelog', href: 'https://github.com/fevamo/civic-ui/blob/main/CHANGELOG.md', newTab: true },
      { label: 'MIT license', href: 'https://github.com/fevamo/civic-ui/blob/main/LICENSE', newTab: true },
      { label: 'Accessibility', href: '/docs/accessibility' }
    ]
  }
]
</script>

<template>
  <div v-if="isStandalone">
    <component :is="page" v-bind="pageProps" />
  </div>

  <div v-else class="pg-app">
    <SiteHeader
      :items="navItems"
      links-align="start"
      nav-label="Playground navigation"
      mobile-nav-label="Playground navigation, mobile"
    >
      <template #brand>
        <a href="/" class="pg-brand">
          Civic UI
          <span v-if="version" class="pg-brand__version">v{{ version }}</span>
        </a>
      </template>
      <template #actions>
        <div class="pg-header__actions">
          <AppButton variant="ghost" size="sm" href="/search">Search</AppButton>
          <ColorModeToggle size="sm" />
        </div>
      </template>
    </SiteHeader>

    <div :class="['pg-body', { 'pg-body--full': !hasSidebar }]">
      <CatalogSidebar v-if="hasSidebar" :kind="sidebarKind" :active="route.slug" />
      <main id="main-content" :class="['pg-main', { 'pg-main--full': !hasSidebar }]">
        <component :is="page" :key="route.path" v-bind="pageProps" />
      </main>
    </div>

    <SiteFooter
      :columns="footerColumns"
      :heading-level="2"
      copyright="© 2026 Fevamo. MIT licensed."
    >
      <template #brand>
        <div class="pg-footer-brand">
          <p class="pg-footer-brand__name">Civic UI</p>
          <p class="pg-footer-brand__text">
            Accessible Vue 3 components and page sections for public-sector websites.
          </p>
          <p class="pg-footer-brand__by">
            Developed by
            <a href="https://fevamo.de" target="_blank" rel="noopener noreferrer">
              Fevamo<span class="cui-visually-hidden"> (opens in a new tab)</span>
            </a>
          </p>
        </div>
      </template>
    </SiteFooter>
  </div>
</template>
