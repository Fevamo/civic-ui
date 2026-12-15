import 'civic-ui'
import './styles.css'
import { createApp } from 'vue'
import { generatePalette, initColorMode, setColorMode } from 'civic-ui'
import App from './App.vue'

// Light is the library default at :root, so a light preview nested in a dark
// page would inherit the dark tokens. Restate the light values once, from the
// same palette engine that produces tokens.css.
const { tokens } = generatePalette('default')
const lightMode = document.createElement('style')
lightMode.textContent = `[data-cui-mode='light'] { color-scheme: light; ${Object.entries({
  ...tokens,
  '--cui-shadow-sm': '0 1px 3px rgba(7, 22, 38, 0.08)',
  '--cui-shadow-md': '0 8px 24px rgba(7, 22, 38, 0.1)',
  '--cui-shadow-lg': '0 20px 48px rgba(7, 22, 38, 0.14)',
  '--cui-shadow-float': '0 12px 28px rgba(7, 22, 38, 0.16)'
}).map(([name, value]) => `${name}: ${value};`).join(' ')}`
document.head.append(lightMode)

initColorMode({ default: 'auto' })

// The browser test passes ?mode=dark|light, and a shared link can too. This
// sets the visitor's choice for the page, exactly like the toggle would.
const previewMode = new URLSearchParams(window.location.search).get('mode')
if (previewMode === 'dark' || previewMode === 'light') setColorMode(previewMode)

createApp(App).mount('#app')
