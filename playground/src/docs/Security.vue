<script setup>
import CodeBlock from '../components/CodeBlock.vue'

const sanitizer = `import { configureSecurity } from 'civic-ui'
import DOMPurify from 'dompurify'

configureSecurity(
  {
    sanitizeHtml: (raw) => DOMPurify.sanitize(raw, { USE_PROFILES: { svg: true, svgFilters: true } }),
    sanitizeUrl: (raw) => myBackendUrlAllowlist(raw)
  },
  { lock: true }
)`

const headers = `Content-Security-Policy: default-src 'self'; img-src 'self' data: blob:; font-src 'self'; style-src 'self'; script-src 'self'; object-src 'none'; form-action 'self'; frame-ancestors 'none'; base-uri 'self'
Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: geolocation=(), camera=(), microphone=()`
</script>

<template>
  <div>
    <p>
      Civic UI is tested against the frontend requirements of <strong>OWASP ASVS 5.0</strong> (V1
      Encoding and Sanitization, V3 Web Frontend Security) and
      <strong>BSI IT-Grundschutz APP.3.1</strong>, alongside the accessibility conformance covered
      under <a href="/docs/accessibility">Accessibility</a>.
    </p>

    <h2>The two untrusted-data sinks</h2>
    <p>
      Only two kinds of props render values that content, not just developer markup, controls:
    </p>
    <ol>
      <li>
        Raw SVG through <code>v-html</code>: the <code>icon</code>,
        <code>socialLinks[].icon</code> and <code>contactMethods[].icon</code> props on
        <code>Card</code>, <code>Sidebar</code>, <code>StatCard</code>, <code>SiteFooter</code> and
        <code>AppointmentSection</code>.
      </li>
      <li>
        URLs bound to <code>href</code>, <code>src</code>, <code>poster</code> or a CSS
        <code>url()</code>: every link, image and video prop in the library.
      </li>
    </ol>
    <p>Both route through <code>src/utils/security.js</code> instead of binding directly.</p>

    <table>
      <thead>
        <tr><th scope="col">Function</th><th scope="col">Used for</th><th scope="col">Default behavior</th></tr>
      </thead>
      <tbody>
        <tr>
          <td><code>sanitizeHtml</code></td>
          <td>every <code>v-html</code> call site</td>
          <td>
            Allowlist for SVG shapes and simple rich text. Scripts, styles, iframes, forms, event
            handlers, <code>style</code> and external <code>url()</code> are dropped; unknown
            elements are unwrapped. Needs a DOM; returns an empty string in SSR.
          </td>
        </tr>
        <tr>
          <td><code>sanitizeUrl</code></td>
          <td><code>href</code> and <code>to</code></td>
          <td>
            Allows <code>http</code>, <code>https</code>, <code>mailto</code>, <code>tel</code> and
            scheme-less URLs. Everything else becomes <code>#</code>.
          </td>
        </tr>
        <tr>
          <td><code>sanitizeMediaUrl</code></td>
          <td><code>src</code> and <code>poster</code></td>
          <td>
            The same allowlist plus <code>blob:</code> and <code>data:image|video|audio</code>.
            Anything else becomes an empty string, so no request is made.
          </td>
        </tr>
        <tr>
          <td><code>mediaReferrerPolicy</code></td>
          <td>every library <code>&lt;img&gt;</code></td>
          <td>
            <code>strict-origin-when-cross-origin</code>: an external image host sees the origin at
            most, never the page path or query.
          </td>
        </tr>
        <tr>
          <td><code>sanitizeCssUrl</code></td>
          <td>CSS <code>background-image</code></td>
          <td>Runs <code>sanitizeMediaUrl</code>, then quotes and escapes the result into <code>url()</code>.</td>
        </tr>
      </tbody>
    </table>
    <p>
      New-tab links always pair <code>target="_blank"</code> with
      <code>rel="noopener noreferrer"</code>. Internal lookups keyed by data use
      <code>hasOwn()</code>, so a value such as <code>"constructor"</code> cannot resolve through the
      prototype chain.
    </p>

    <h2>Register your own sanitizer</h2>
    <p>
      Register it once at startup instead of patching every component. Every call site above picks
      it up. The option fails closed: a sanitizer that is not a function throws instead of silently
      keeping the default. <code>lock: true</code> prevents a later script from switching it off.
    </p>
    <CodeBlock :code="sanitizer" />
    <p>
      The same hook is the integration point for a backend allowlist or content-moderation API: call
      it from inside <code>sanitizeUrl</code> or <code>sanitizeHtml</code> and cache the result.
    </p>

    <h2>SSR safety</h2>
    <p>
      <code>Carousel</code>, <code>HeroSection</code>'s reduced-motion check, and the shared
      <code>useFocusTrap</code> and <code>useScrollLock</code> helpers defer browser access to
      <code>onMounted()</code> or guard it, so server rendering does not throw. Follow the same
      pattern in your own components. localStorage access is wrapped in try/catch, because it can
      throw in private or locked-down browsing.
    </p>

    <h2>Recommended response headers</h2>
    <p>
      The library needs no inline <code>eval</code> and no third-party script, style or font host, so
      a strict policy only needs the exceptions listed in <a href="/docs/theming">Theming</a> for
      palette injection and SSR style attributes.
    </p>
    <CodeBlock language="http" :code="headers" />
    <p>
      <code>applyPalette()</code> injects one <code>&lt;style&gt;</code> element: pass a nonce and add
      it to <code>style-src</code>, or generate the palette at build time. Server rendering writes
      component styles as inline attributes, which <code>style-src 'self'</code> blocks; add
      <code>'unsafe-hashes'</code> with the hashes or <code>style-src-attr 'unsafe-inline'</code>.
      For Trusted Types, have <code>sanitizeHtml</code> return <code>TrustedHTML</code>.
    </p>

    <h2>Dependencies and SBOM</h2>
    <p>
      There are no runtime dependencies besides the Vue peer. <code>npx civic-ui audit</code> runs
      <code>npm audit</code> for a consuming project, and <code>npm run sbom</code> in this repository
      writes a CycloneDX bill of materials for a procurement or BSI-style review.
    </p>
  </div>
</template>
