<script setup>
import { guides, counts } from '../data/catalog'
</script>

<template>
  <div>
    <header class="pg-page-header">
      <h1>Documentation</h1>
      <p class="pg-lead">
        Short guides cover installing Civic UI, theming it, the utility classes, the audit for your
        own project, and the accessibility and security guarantees behind the components. The API
        reference for every component is generated from its source.
      </p>
    </header>

    <section class="pg-group" aria-labelledby="guides-heading">
      <h2 id="guides-heading">Guides</h2>
      <div class="pg-rows">
        <a v-for="guide in guides" :key="guide.slug" :href="`/docs/${guide.slug}`" class="pg-row">
          <span class="pg-row__name">{{ guide.title }}</span>
          <span class="pg-row__text">{{ guide.summary }}</span>
        </a>
      </div>
    </section>

    <section class="pg-group" aria-labelledby="reference-heading">
      <h2 id="reference-heading">Reference</h2>
      <div class="pg-rows">
        <a href="/components" class="pg-row">
          <span class="pg-row__name">Components</span>
          <span class="pg-row__text">All {{ counts.components }} components with live examples and props.</span>
        </a>
        <a href="/sections" class="pg-row">
          <span class="pg-row__name">Sections</span>
          <span class="pg-row__text">All {{ counts.sections }} page sections with live examples and props.</span>
        </a>
      </div>
    </section>
  </div>
</template>
