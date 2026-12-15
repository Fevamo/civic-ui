<script setup>
import { onBeforeUnmount, ref } from 'vue'

const props = defineProps({
  code: { type: String, required: true },
  language: { type: String, default: 'vue' }
})

const copied = ref(false)
let timer = null

async function copy() {
  try {
    await navigator.clipboard.writeText(props.code)
    copied.value = true
    clearTimeout(timer)
    timer = setTimeout(() => (copied.value = false), 2000)
  } catch {
    copied.value = false
  }
}

onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <div class="pg-codeblock">
    <div class="pg-codeblock__bar">
      <span>{{ language }}</span>
      <button type="button" class="pg-copy" @click="copy">
        {{ copied ? 'Copied' : 'Copy' }}
      </button>
      <span class="cui-visually-hidden" role="status">{{ copied ? 'Code copied to the clipboard' : '' }}</span>
    </div>
    <pre tabindex="0"><code>{{ code }}</code></pre>
  </div>
</template>
