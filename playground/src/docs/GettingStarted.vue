<script setup>
import CodeBlock from '../components/CodeBlock.vue'

const install = 'npm install civic-ui vue'

const plugin = `// main.js
import { createApp } from 'vue'
import CivicUI from 'civic-ui'
import App from './App.vue'

createApp(App).use(CivicUI).mount('#app')

// Every component is registered as <cui-...>:
// <cui-button>, <cui-hero-section>, <cui-data-table>, ...`

const named = `import { AppButton, Card, HeroSection } from 'civic-ui'`

const unstyled = `import CivicUI from 'civic-ui/unstyled'
import 'civic-ui/style.css' // omit to supply every style yourself`

const german = `import { configureI18n } from 'civic-ui'
import { de } from 'civic-ui/locales'

configureI18n(de)`

const router = `import { configureLinks } from 'civic-ui'
import { RouterLink } from 'vue-router'

configureLinks({ linkComponent: RouterLink })`

const firstPage = `<script setup>
import { HeroSection } from 'civic-ui'
${'</'}script>

<template>
  <HeroSection title="Welcome" text="Built with Civic UI." />
</template>`
</script>

<template>
  <div>
    <p>
      Civic UI is a Vue 3 component library and page-building kit. It requires
      <strong>Vue 3.4 or later</strong> and has no runtime dependencies besides Vue.
    </p>

    <h2>Install</h2>
    <CodeBlock language="bash" :code="install" />
    <p>
      The stylesheet ships inside the package as <code>dist/civic-ui.css</code>. The default entry
      point imports it for you, so there is no separate CSS import in the common case.
    </p>

    <h2>Register the components</h2>

    <h3>Global plugin</h3>
    <p>
      Registers every component under a <code>Cui*</code> name, which templates use in kebab case:
      <code>&lt;cui-button&gt;</code>, <code>&lt;cui-hero-section&gt;</code>. The plugin also accepts
      the color mode option shown under <a href="/docs/theming">Theming</a>.
    </p>
    <CodeBlock :code="plugin" />

    <h3>Named imports</h3>
    <p>Only the components you import end up in the bundle:</p>
    <CodeBlock :code="named" />

    <h2>Control when the stylesheet loads</h2>
    <p>
      Import from <code>civic-ui/unstyled</code> to get the same components without the CSS side
      effect, for example to place the stylesheet at a specific point in your cascade or to replace
      it with your own skin:
    </p>
    <CodeBlock :code="unstyled" />
    <p>
      The CommonJS build never loads CSS on its own; import <code>civic-ui/style.css</code> yourself
      there.
    </p>

    <h2>Translate the library's own texts</h2>
    <p>
      Button labels, screen-reader names and announcements come from one catalog. English is built
      in and German ships alongside. Call this once before mounting:
    </p>
    <CodeBlock :code="german" />
    <p>
      <code>configureI18n()</code> also accepts a partial object to change single texts, and a
      component's own label prop still wins for that instance. <code>resetI18n()</code> drops every
      override and returns to the built-in English catalog, which is what a test wants between
      cases.
    </p>

    <h2>Use your router</h2>
    <p>
      Register your router's link component once and every data-driven link navigates client-side
      for internal paths: section actions, cards, steps, footer, breadcrumbs and sidebars.
      External links, <code>mailto:</code>, <code>tel:</code>, file downloads and links with
      <code>newTab</code> stay plain anchors.
    </p>
    <CodeBlock :code="router" />
    <p>
      Internal means a root-relative path such as <code>/contact</code> that is not a file download.
      Pass your own rule as <code>isInternal</code> when your app lives under a prefix. A
      component's <code>tag</code> prop still overrides the choice for one element.
    </p>

    <h2>Your first page</h2>
    <CodeBlock :code="firstPage" />

    <h2>Next</h2>
    <ul>
      <li><a href="/docs/theming">Theming</a>: tokens, palette generation, section themes, dark mode and fonts.</li>
      <li><a href="/components">Components</a> and <a href="/sections">Sections</a>: live examples and generated API references.</li>
      <li><a href="/docs/accessibility">Accessibility</a>: what is implemented against WCAG 2.2 AA and the standards behind it.</li>
    </ul>
  </div>
</template>
