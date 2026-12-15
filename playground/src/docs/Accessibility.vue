<script setup>
import CodeBlock from '../components/CodeBlock.vue'

const skipLink = '<a href="#main-content" class="cui-skip-link">Skip to main content</a>'

const newTab = `<CtaBanner
  title="Read the annual report"
  :action="{ label: 'Open PDF', href: '/report.pdf', newTab: true }"
/>`
</script>

<template>
  <div>
    <p>
      The component set is built and tested against <strong>WCAG 2.2 Level AA</strong>,
      <strong>EN 301 549</strong> and <strong>BITV 2.0</strong>, with the expectation of zero
      third-party requests on top. This is a conformance target the library is built against, not a
      third-party certification: conformance is always a property of the finished page.
    </p>

    <div class="pg-note">
      <p>
        EN 301 549 V3.2.1 requires WCAG 2.1 AA including 4.1.1 Parsing. ETSI published V4.1.1 in
        September 2026, which moves clauses 9 to 11 to WCAG 2.2 AA and drops 4.1.1. Civic UI targets
        the union of both: WCAG 2.2 AA plus 4.1.1, so pages are ready for V4.1.1 once it is cited in
        the Official Journal.
      </p>
    </div>

    <h2>Keyboard and focus</h2>
    <ul>
      <li>
        Every clickable surface is a real <code>&lt;button&gt;</code>, <code>&lt;a&gt;</code> or
        native form element. There are no <code>div</code> buttons, so Enter, Space, focus and the
        button/link announcement come from the browser.
      </li>
      <li>
        <code>FileUpload</code> wraps a real, visually hidden file input: keyboard users tab to it and
        open the picker with Enter or Space.
      </li>
      <li>
        No keyboard trap outside dialogs. <code>Modal</code> and the modal cookie banner keep Tab
        inside while open and can always be left with Escape or a close button.
      </li>
      <li>
        <code>Tabs</code> implements the WAI-ARIA tabs pattern: roving tabindex, arrow keys, Home and
        End, and a focusable panel.
      </li>
      <li>
        <code>Carousel</code> skips autoplay under <code>prefers-reduced-motion</code> and otherwise
        shows a pause/play control. The same applies to <code>HeroSection</code>'s background video.
      </li>
    </ul>

    <h2>Focus management</h2>
    <p>
      <code>useFocusTrap</code> moves focus into a dialog, cycles Tab and Shift+Tab, and restores
      focus to the trigger on close. <code>Dropdown</code> and <code>Popover</code> apply the same
      discipline on Escape and outside click. Every focusable element has a visible
      <code>:focus-visible</code> ring drawn from <code>--cui-focus-ring</code>.
    </p>
    <p>
      <code>AppShell</code> and <code>SiteHeader</code> render a skip link as their first element.
      <code>AppShell</code> wires it to its own <code>&lt;main&gt;</code>;
      <code>SiteHeader</code> takes <code>skipToId</code>.
    </p>
    <CodeBlock language="html" :code="skipLink" />

    <h2>Semantics and ARIA</h2>
    <ul>
      <li>
        ARIA roles are only applied when the matching keyboard behavior is implemented.
        <code>Dropdown</code>'s panel deliberately has no <code>role="menu"</code>: it holds arbitrary
        content, and an incomplete menu role is worse than none.
      </li>
      <li>
        Dynamic ARIA state is bound to the same reactive state as the visuals:
        <code>aria-expanded</code>, <code>aria-selected</code>, <code>aria-current</code>,
        <code>aria-invalid</code>, <code>aria-required</code>, and
        <code>aria-hidden</code> plus <code>inert</code> on collapsed panels.
      </li>
      <li>
        Live regions match urgency. <code>Alert</code>, <code>AlertBanner</code> and
        <code>Toast</code> use <code>role="alert"</code> only for warning and danger, and
        <code>role="status"</code> otherwise. The regions are in the DOM before a message arrives.
      </li>
      <li>
        Decorative SVGs are <code>aria-hidden</code>. Where an icon carries information, such as the
        testimonial rating or the avatar presence dot, the information is also exposed as text.
      </li>
      <li>
        Every dialog has an accessible name: <code>aria-labelledby</code> pointing at its visible
        title, or an explicit <code>ariaLabel</code> for a title-less sheet.
      </li>
    </ul>

    <h2>Links that open a new tab</h2>
    <p>
      Every link object accepts <code>newTab: true</code> and <code>AppButton</code> and
      <code>Card</code> accept a <code>newTab</code> prop. Such links get
      <code>target="_blank"</code> with <code>rel="noopener noreferrer"</code> and a visually hidden
      "(opens in a new tab)" suffix. The hint is part of the translation catalog.
    </p>
    <CodeBlock :code="newTab" />

    <h2>Forms</h2>
    <ul>
      <li>
        Every field associates its label with its control via <code>id</code>/<code>for</code>,
        generated per instance with <code>useId()</code>. <code>RadioGroup</code> uses a
        <code>fieldset</code> and <code>legend</code>.
      </li>
      <li>
        <code>hint</code> and <code>error</code> are linked with <code>aria-describedby</code> and
        <code>aria-errormessage</code>, and <code>aria-invalid</code> is bound to the same error
        prop that drives the styling.
      </li>
      <li>
        Rejected files and tags are named on screen with the reason, in a live region that exists
        before the first rejection.
      </li>
      <li>
        <code>DataTable</code> takes a visually hidden <code>caption</code> and keeps
        <code>aria-sort</code> in sync with the sort state.
      </li>
    </ul>

    <h2>Motion and timing</h2>
    <p>
      Every transition and animation respects reduced motion: with the OS setting on, they finish at
      once, run only once, and scrolling jumps instead of animating. <code>Spinner</code> slows down
      instead of stopping, because its motion is the message. Toast timers pause on hover and focus.
    </p>

    <h2>Color and contrast</h2>
    <p>
      The token palette clears the WCAG AA thresholds for every surface it is used on, including the
      dark color mode and dark section bands. Controls whose outline is their only affordance use
      <code>--cui-border-control</code>, which clears 3:1; the lighter
      <code>--cui-border</code> is for decorative dividers only. If you override a color, re-check
      the pairing: the library cannot verify a value you supply.
    </p>

    <h2>Privacy</h2>
    <p>
      There are zero requests to third-party hosts by default. Fonts are self-hosted, and there is
      no embed that loads on its own. Use <a href="/components/ConsentEmbed">ConsentEmbed</a> for
      videos and maps: it requests nothing until the visitor loads it, and can remember the choice
      per provider, revocably.
    </p>

    <h2>What stays your responsibility</h2>
    <ul>
      <li>Alt text for meaningful images, and decorative treatment for the rest.</li>
      <li>A heading hierarchy that still makes sense when sections are nested.</li>
      <li>Labels for <code>RangeSlider</code> and <code>ProgressBar</code>, whose <code>label</code> props are optional.</li>
      <li>Captions and audio description for your own videos.</li>
      <li>
        BITV 2.0 operator duties: an accessibility statement with a feedback route and the
        conciliation body, Easy Language explanations on the start page, and German Sign Language
        videos.
      </li>
    </ul>

    <h2>Verify it</h2>
    <ul>
      <li>
        <code>npm run test:a11y-e2e</code> runs axe-core in Chromium against the built playground,
        light and dark, at desktop width and 320px, and counts third-party requests.
      </li>
      <li>
        The unit suite mounts every exported component with axe-core
        (<code>test/a11y/axe.spec.js</code>).
      </li>
      <li>
        <code>npx civic-ui audit</code> statically checks a consuming project's templates and
        scripts.
      </li>
      <li>
        Then do the checks no scanner can replace: keyboard only, a screen reader (NVDA or
        VoiceOver), and a review of your own content.
      </li>
    </ul>
  </div>
</template>
