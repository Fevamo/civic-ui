<script setup>
import CodeBlock from '../components/CodeBlock.vue'

const toast = `import { useToast } from 'civic-ui'

const toast = useToast()
toast.success('Saved.')
toast.danger('Failed.')
toast.push('Message', { variant: 'info', title: '', duration: 10000 })`

const consent = `const { consent, categories, accept, reject, reset, hasConsent } = useCookieConsent({
  storageKey: 'cui-cookie-consent',
  version: '2026-10',
  maxAgeDays: 365
})

accept()                                      // accept everything
accept({ analytics: true, marketing: false }) // a customize choice
hasConsent('analytics')                       // true only if accepted and granted`

const colorMode = `import { useColorMode, initColorMode, setColorMode, toggleColorMode } from 'civic-ui'

initColorMode({ default: 'auto' })

const { mode, resolved, isDark, setMode, toggle, reset } = useColorMode()
setColorMode('dark')
toggleColorMode()`

const reveal = `<script setup>
import { vReveal } from 'civic-ui'
${'</'}script>

<template>
  <div v-reveal>Fades in once it is in view.</div>
  <li v-for="(item, i) in items" v-reveal="i * 70">{{ item }}</li>
</template>`

const focusTrap = `const container = ref(null)
const open = ref(false)
useFocusTrap(open, container)`

const colorModeHelpers = `import {
  getColorMode,
  getResolvedColorMode,
  resetColorMode,
  COLOR_MODES
} from 'civic-ui'

getColorMode()          // 'light' | 'dark' | 'auto': the stored choice
getResolvedColorMode()  // 'light' | 'dark': what the page actually shows
resetColorMode()        // back to the default, forgets the stored choice
COLOR_MODES             // ['light', 'dark', 'auto']`
</script>

<template>
  <div>
    <p>
      The components are built on a small set of framework-level helpers. Each one is exported and
      usable in your own components.
    </p>

    <h2>useToast()</h2>
    <p>
      A global toast queue. Mount <code>&lt;ToastContainer /&gt;</code> once near the app root, then
      push from anywhere. Warning and danger toasts do not close on their own unless you pass a
      duration; others last at least 10 seconds. <code>configureToast({ duration: 0 })</code> turns
      auto-closing off.
    </p>
    <CodeBlock :code="toast" />

    <h2>useCookieConsent(options?)</h2>
    <p>
      Persists a versioned decision in localStorage and shares it between every caller with the same
      storage key. A record from another version, an expired or a malformed one counts as undecided,
      so visitors are asked again. <code>accept()</code> only accepts everything with no argument (or
      <code>null</code>); any other argument throws instead of recording full consent by accident.
    </p>
    <CodeBlock :code="consent" />
    <p>
      <code>CookieConsent</code> is presentation only: it emits <code>accept</code>,
      <code>reject</code> and <code>customize</code>. This composable is what actually gates
      analytics or marketing scripts. <code>revokeEmbedConsent(provider)</code> unloads every
      remembered <a href="/components/ConsentEmbed">ConsentEmbed</a> of that provider at once.
    </p>

    <h2>useColorMode()</h2>
    <p>
      Manages the page-wide mode: writes <code>data-cui-mode</code> on the document element,
      remembers the choice, and follows OS changes while the mode is <code>auto</code>. Every caller
      shares one state, so a <a href="/components/ColorModeToggle">ColorModeToggle</a> in the header
      and your own settings page stay in sync.
    </p>
    <CodeBlock :code="colorMode" />
    <p>
      Outside a component, or in a plain script, the same state is reachable without the composable:
      <code>getColorMode()</code> returns the stored choice, <code>getResolvedColorMode()</code>
      what the page shows right now (so <code>auto</code> resolves to light or dark),
      <code>resetColorMode()</code> forgets the choice, and <code>COLOR_MODES</code> lists the three
      values for a select or a validator.
    </p>
    <CodeBlock :code="colorModeHelpers" />

    <h2>useId(prefix?)</h2>
    <p>
      Returns a stable, unique id for wiring <code>aria-*</code> attributes between a control and
      its label or panel. Every generated id in the library comes from here.
    </p>

    <h2>useClickOutside(elRef, callback)</h2>
    <p>
      Runs the callback when a click lands outside the element, or when keyboard focus moves outside
      it. Check <code>event.type === 'focusin'</code> to tell the two apart. Used by
      <code>Dropdown</code> and <code>Popover</code>.
    </p>

    <h2>useScrollspy(ids, options?)</h2>
    <p>
      An IntersectionObserver-based section tracker returning <code>{ activeId }</code>. Used by
      <code>ScrollspyNav</code>.
    </p>

    <h2>useScrollLock(openRef)</h2>
    <p>
      A reference-counted body scroll lock with padding compensation, so the page does not jump when
      the scrollbar disappears. Used by <code>Modal</code> and optionally by
      <code>CookieConsent</code>.
    </p>

    <h2>useFocusTrap(openRef, containerRef)</h2>
    <p>
      Moves focus into the container, cycles Tab and Shift+Tab, and restores focus to the trigger on
      close. Used by every <code>Modal</code> placement; pair it with your own overlay the same way.
    </p>
    <CodeBlock :code="focusTrap" />

    <h2>vReveal</h2>
    <p>
      An IntersectionObserver scroll-reveal directive exported for <code>&lt;script setup&gt;</code>
      so <code>v-reveal</code> resolves automatically. Pass a number to stagger a list in
      milliseconds. It respects reduced motion. Used by <code>MediaTextSection</code>,
      <code>StepsSection</code> and <code>AppointmentSection</code>.
    </p>
    <CodeBlock :code="reveal" />
  </div>
</template>
