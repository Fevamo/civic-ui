<script setup>
import CodeBlock from '../components/CodeBlock.vue'

const tokens = `:root {
  --cui-color-navy: #0b2540;      /* primary ink */
  --cui-color-yellow: #ffcc00;    /* accent */
  --cui-font-sans: 'Inter', sans-serif;
}`

const palette = `import { generatePalette, applyPalette } from 'civic-ui'

applyPalette(generatePalette({ primary: '#123456' }))`

const modes = `generatePalette('forest')                       // a preset
generatePalette({ primary: '#123456' })          // one brand color
generatePalette({ primary: '#123456', danger: '#a4231b' })
generatePalette({ /* every role explicitly */ })`

const startup = `import { createApp } from 'vue'
import CivicUI, { generatePalette, applyPalette } from 'civic-ui'
import App from './App.vue'

applyPalette(generatePalette({ primary: '#123456', accent: '#e8b84b' }))
createApp(App).use(CivicUI).mount('#app')`

const colorMode = `import { createApp } from 'vue'
import CivicUI from 'civic-ui'

createApp(App).use(CivicUI, { colorMode: 'auto' }).mount('#app')`

const toggle = `<SiteHeader>
  <template #actions><ColorModeToggle /></template>
</SiteHeader>`

const fonts = `:root {
  --cui-font-heading: 'Fraunces', Georgia, serif;
  --cui-heading-weight: 650;
  --cui-heading-letter-spacing: -0.01em;
}`

const colorModeScript = `<script>
  document.documentElement.setAttribute("data-cui-mode", localStorage.getItem("cui-color-mode") || "auto")
${'</'}script>`

const surfaces = `:root {
  --cui-surface: #fffdf8;
  --cui-surface-glass: rgb(255 253 248 / 0.9);
}`

const themeHelpers = `import { sectionThemes, themeRoles, resolveBackground } from 'civic-ui'

sectionThemes.navy   // { bg, text, heading, eyebrow }
themeRoles.primary   // 'navy': the role alias of a theme key

resolveBackground('primary')      // { type: 'theme', key: 'navy', bg, text, heading, eyebrow }
resolveBackground('#123456')      // { type: 'color', bg: '#123456' }
resolveBackground('/hero.jpg')    // { type: 'image', image: '/hero.jpg' }
resolveBackground('rgb(0 0 0) url(x)') // null: looks like a color, does not parse`

const contrast = `import { getContrastRatio, checkContrast, ensureContrast, CONTRAST } from 'civic-ui'

getContrastRatio('#001d35', '#ffffff')   // 17.11

checkContrast('#767676', '#ffffff')
// { ratio: 4.54, aaText: true, aaLarge: true, aaaText: false, ui: true }

ensureContrast('#767676', '#ffffff')     // unchanged: already passes
ensureContrast('#aaaaaa', '#ffffff')     // '#747474': darkened to 4.5:1
ensureContrast('#aaaaaa', '#ffffff', CONTRAST.AAA_TEXT) // '#585858': 7:1 instead`
</script>

<template>
  <div>
    <p>
      Every visual value a component uses is a CSS custom property from
      <code>src/styles/tokens.css</code>, scoped to <code>:root</code>. Components never hard-code a
      color or font, so a full re-skin needs no component edits.
    </p>

    <h2>Override tokens</h2>
    <p>Load your overrides after the library stylesheet:</p>
    <CodeBlock language="css" :code="tokens" />
    <p>
      A dark-surface variant is available on any element via
      <code>data-cui-theme="dark"</code>. <code>HeroSection</code> and <code>CtaBanner</code> set it
      themselves when their <code>background</code> is dark, so links, focus rings and outline
      buttons in their slots switch to light ink.
    </p>

    <h2>Generate an accessible palette</h2>
    <p>
      <code>generatePalette()</code> fills in whatever roles you leave out and contrast-checks every
      pairing the components actually render. <code>applyPalette()</code> installs the result as
      custom properties and updates the section themes. It returns a function that reverts the
      change; <code>resetPalette()</code> does the same directly.
    </p>
    <CodeBlock :code="palette" />

    <h3>Four ways to configure it</h3>
    <CodeBlock :code="modes" />
    <ul>
      <li>
        Presets: <code>'default'</code>, <code>'forest'</code>, <code>'burgundy'</code>,
        <code>'slate'</code> (see <code>presetPalettes</code>).
      </li>
      <li>
        Roles: <code>primary</code>, <code>accent</code>, <code>secondary</code>,
        <code>tertiary</code>, <code>quaternary</code>, <code>highlight</code>,
        <code>neutralDark</code>, <code>success</code>, <code>warning</code>, <code>danger</code>,
        <code>info</code>, <code>bg</code>. Also exported as <code>paletteRoles</code>.
      </li>
    </ul>
    <p>
      Semantic pairs and the direct pairings the components hard-code are corrected in lightness
      only, and <code>result.contrast.checks</code> reports each ratio with
      <code>allPass</code> as the summary. <code>generatePalette()</code> throws if
      <code>bg</code> is dark: dark pages are what <code>data-cui-mode="dark"</code> is for.
    </p>

    <h3>Apply once at startup</h3>
    <CodeBlock :code="startup" />
    <p>
      In SSR, use <code>generatePalette(...).tokens</code> and render the <code>:root</code> block
      yourself; <code>applyPalette()</code> needs a <code>document</code>.
    </p>

    <h2>Dark and light mode</h2>
    <p>
      The mode is one attribute on <code>&lt;html&gt;</code>: absent or <code>light</code>,
      <code>dark</code>, or <code>auto</code> (follows the OS setting live). Visitors change it with
      <a href="/components/ColorModeToggle">ColorModeToggle</a> or your own control, and the choice
      is remembered in localStorage under <code>cui-color-mode</code>.
    </p>
    <CodeBlock :code="colorMode" />
    <CodeBlock :code="toggle" />
    <p>
      Without the plugin, use <code>initColorMode({ default: 'auto' })</code>,
      <code>setColorMode('dark')</code> or <code>toggleColorMode()</code>. To avoid a light flash on
      a static page, set the attribute before first paint:
    </p>
    <CodeBlock language="html" :code="colorModeScript" />
    <p>
      Generating a palette also derives a matching dark mode. Emphasis fills invert to light ink,
      while the curated section themes keep their own text colors.
    </p>

    <h2>Section color themes</h2>
    <p>
      Hero-like sections take one <code>background</code> value, never a separate text color. Each
      theme maps to a palette role, so it follows your brand when you generate a palette. The older
      color names still work and mean the same theme.
    </p>
    <table>
      <thead>
        <tr><th scope="col">Role key</th><th scope="col">Same as</th><th scope="col">Default field</th><th scope="col">Default heading</th></tr>
      </thead>
      <tbody>
        <tr><td><code>primary</code> (default)</td><td><code>navy</code></td><td>#001d35</td><td>white</td></tr>
        <tr><td><code>secondary</code></td><td><code>teal</code></td><td>#02767f</td><td>white</td></tr>
        <tr><td><code>tertiary</code></td><td><code>purple</code></td><td>#3b2781</td><td>accent</td></tr>
        <tr><td><code>quaternary</code></td><td><code>violet</code></td><td>#6e57ce</td><td>accent</td></tr>
        <tr><td><code>accent</code></td><td><code>gold</code></td><td>#ffed3e</td><td>purple</td></tr>
        <tr><td><code>highlight</code></td><td><code>sky</code></td><td>#80cdeb</td><td>purple</td></tr>
        <tr><td><code>neutral</code></td><td><code>anthracite</code></td><td>#30353b</td><td>white</td></tr>
        <tr><td><code>light</code></td><td></td><td>white</td><td>navy</td></tr>
      </tbody>
    </table>
    <p>
      <code>background</code> also accepts a raw CSS color or an image URL. A raw color has no
      curated pair, so the section derives one with <code>deriveContrastText()</code> and stays
      readable even when you pass a light color.
    </p>

    <h2>Theme helpers</h2>
    <p>
      The same lookup the sections use is exported, for a component of your own that takes a
      <code>background</code> value. <code>sectionThemes</code> holds the shipped themes,
      <code>themeRoles</code> maps a role name such as <code>primary</code> to its theme key, and
      <code>resolveBackground()</code> turns a theme key, a role, a CSS color or an image URL into
      the values to render. A value that looks like a color but does not parse returns
      <code>null</code>, so a broken color falls back to your default instead of rendering an
      unreadable block. Anything else is treated as an image URL.
    </p>
    <CodeBlock :code="themeHelpers" />

    <h2>Contrast checks</h2>
    <p>
      The palette engine checks every pairing it generates. The same functions are exported, so a
      project can check its own colors, for example in a test:
    </p>
    <CodeBlock :code="contrast" />
    <p>
      <code>CONTRAST</code> holds the thresholds the library designs against: <code>AA_TEXT</code>
      (4.5), <code>AA_LARGE</code> (3), <code>AAA_TEXT</code> (7), <code>AAA_LARGE</code> (4.5) and
      <code>UI</code> (3, for focus rings and meaningful borders).
      <code>ensureContrast()</code> keeps hue and saturation and moves only the lightness, so a
      brand color stays recognisable.
    </p>

    <h2>Surfaces</h2>
    <p>
      Boxes read one of three surface tokens, split by elevation:
      <code>--cui-surface</code> for in-flow boxes (cards, inputs, sidebar),
      <code>--cui-surface-raised</code> for floating ones (modal, menu, toast), and
      <code>--cui-surface-glass</code> for the sticky navigation bar.
    </p>
    <CodeBlock language="css" :code="surfaces" />

    <h2>Fonts</h2>
    <p>
      IBM Plex Sans is the one typeface for body copy and headings, IBM Plex Mono for code, and
      Source Serif 4 for the occasional editorial accent. All three are vendored as local
      <code>.woff2</code> files and declared in <code>base.css</code>: no request leaves the
      visitor's browser for a font host.
    </p>
    <CodeBlock language="css" :code="fonts" />
    <p>
      <code>--cui-font-heading</code> reaches <code>h1</code>-<code>h3</code> and every title
      element that is not a heading tag, including card titles and the hero headline.
    </p>
  </div>
</template>
