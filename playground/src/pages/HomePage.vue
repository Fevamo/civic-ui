<script setup>
// The playground's landing page: a short pitch with the install command and
// three entry points into the library. No demo pages, no fake forms.
import { AppButton } from 'civic-ui'
import { counts } from '../data/catalog'
import CodeBlock from '../components/CodeBlock.vue'

const installCommand = 'npm install civic-ui vue'

const links = [
  {
    href: '/docs',
    title: 'Documentation',
    text: 'Install, theme and ship an accessible interface in five short guides.'
  },
  {
    href: '/components',
    title: 'Components',
    text: `${counts.components} building blocks, from buttons and forms to tables and overlays.`
  },
  {
    href: '/sections',
    title: 'Sections',
    text: `${counts.sections} page-ready blocks for common civic tasks.`
  }
]
</script>

<template>
  <section class="pg-home">
    <div class="pg-home__hero">
      <div class="pg-home__intro">
        <p class="pg-eyebrow">Vue 3 component library</p>
        <h1>Components for public services</h1>
        <p class="pg-home__lead">
          Accessible Vue components and page sections for government and civic teams.
          Semantic, keyboard-ready and contrast-checked by default.
        </p>

        <div class="pg-actions">
          <AppButton href="/docs/getting-started" size="lg">Get started</AppButton>
          <AppButton href="/components" size="lg" variant="outline">Browse components</AppButton>
        </div>

        <ul class="pg-home__facts" aria-label="At a glance">
          <li><strong>{{ counts.components }}</strong> components</li>
          <li><strong>{{ counts.sections }}</strong> sections</li>
          <li>WCAG 2.2 AA</li>
          <li>No runtime dependencies</li>
        </ul>
      </div>

      <div class="pg-home__install">
        <p class="pg-home__install-label">Install</p>
        <CodeBlock :code="installCommand" language="bash" />
        <p class="pg-home__install-note">
          Vue 3 is the only peer dependency.
          <a href="/docs/getting-started">Read the setup guide</a>.
        </p>
      </div>
    </div>

    <nav class="pg-home__links" aria-labelledby="explore-title">
      <h2 id="explore-title">Explore the library</h2>
      <div class="pg-home__cards">
        <a v-for="link in links" :key="link.href" :href="link.href" class="pg-home__card">
          <span class="pg-home__card-title">{{ link.title }}</span>
          <span class="pg-home__card-text">{{ link.text }}</span>
          <span class="pg-home__card-arrow" aria-hidden="true">→</span>
        </a>
      </div>
    </nav>
  </section>
</template>
