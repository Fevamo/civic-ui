<script setup>
defineProps({
  entry: { type: Object, required: true }
})

const dash = '—'
</script>

<template>
  <section class="pg-api" aria-labelledby="api-heading">
    <h2 id="api-heading">API reference</h2>
    <p class="pg-api__intro">
      Generated from <code>{{ entry.file }}</code>, so it always matches the component.
    </p>

    <h3>Props</h3>
    <div v-if="entry.props.length" class="pg-table-wrap" tabindex="0">
      <table class="pg-table">
        <thead>
          <tr>
            <th scope="col">Prop</th>
            <th scope="col">Type</th>
            <th scope="col">Default</th>
            <th scope="col">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="prop in entry.props" :key="prop.name">
            <td>
              <code>{{ prop.name }}</code>
              <span v-if="prop.required" class="pg-req">required</span>
            </td>
            <td>
              <span class="pg-prop-type">{{ prop.type }}</span>
              <span v-if="prop.values.length" class="pg-prop-values">{{ prop.values.join(' | ') }}</span>
            </td>
            <td>
              <span class="pg-prop-default">{{ prop.default === null ? dash : prop.default }}</span>
            </td>
            <td>{{ prop.description || dash }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p v-else class="pg-api-empty">This component takes no props.</p>

    <template v-if="entry.emits.length">
      <h3>Events</h3>
      <ul class="pg-api-list">
        <li v-for="event in entry.emits" :key="event"><code>{{ event }}</code></li>
      </ul>
    </template>

    <template v-if="entry.slots.length">
      <h3>Slots</h3>
      <ul class="pg-api-list">
        <li v-for="slot in entry.slots" :key="slot"><code>{{ slot }}</code></li>
      </ul>
    </template>
  </section>
</template>
