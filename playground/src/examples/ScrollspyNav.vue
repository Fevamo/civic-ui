<script setup>
import { ScrollspyNav } from 'civic-ui'

const items = [
  { id: 'spy-overview', label: 'Overview' },
  { id: 'spy-dates', label: 'Dates' },
  { id: 'spy-fees', label: 'Fees' }
]
</script>

<template>
  <div class="demo-grid" style="align-items: start">
    <ScrollspyNav :items="items" title="On this page" appearance="card" />
    <div class="demo-stack">
      <section id="spy-overview">
        <h2>Overview</h2>
        <p>Residents can apply for a parking permit for their own zone.</p>
      </section>
      <section id="spy-dates">
        <h2>Dates</h2>
        <p>Permits are valid from 1 January and renew automatically each year.</p>
      </section>
      <section id="spy-fees">
        <h2>Fees</h2>
        <p>€30 per year for the first permit, €90 for a second permit.</p>
      </section>
    </div>
  </div>
</template>
