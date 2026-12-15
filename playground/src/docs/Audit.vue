<script setup>
import CodeBlock from '../components/CodeBlock.vue'

const run = 'npx civic-ui audit'

const init = `npx civic-ui audit --init
npm run test civic`

const report = `src/views/ContactView.vue
  14:7     error   a11y Form field only has a placeholder, no label  form-label
             | <input type="email" placeholder="E-Mail">
             + Connect a <label for="id"> (or wrap the field in <label>), or add aria-label.  [WCAG 1.3.1 / 3.3.2 (A)]
  31:5     error   sec  v-html="bio" is not sanitized  no-unsanitized-v-html
             | <div v-html="bio" />
             + v-html renders raw HTML: wrap the value in sanitizeHtml() from civic-ui  [OWASP A03]

Summary
  Accessibility: 3 error(s), 1 warning(s), 0 info
  Security     : 1 error(s), 0 warning(s), 1 info`

const config = `{
  "ignore": ["src/legacy/**"],
  "rules": {
    "new-tab-warning": "off",
    "heading-order": "error",
    "third-party-request": "info"
  },
  "npmAudit": false,
  "rendered": "dist"
}`

const silence = `<!-- civic-audit-disable-next-line img-alt -->
<img :src="decorativeShape" role="presentation">`

const fromCode = `import { runAudit, formatReport } from 'civic-ui/audit'

const result = await runAudit({ root: process.cwd(), only: 'accessibility', npmAudit: false })
result.summary // { files, errors, warnings, infos, byCategory, byRule, passed }
result.findings // [{ ruleId, category, severity, file, line, column, message, help, wcag, ref, snippet }]`
</script>

<template>
  <div>
    <p>
      Civic UI ships an audit for <strong>your</strong> project, not only for its own components.
      One command checks every template, page, script and stylesheet for accessibility (WCAG 2.2 AA)
      and security problems, and prints a report: file, line, what is wrong, how to fix it, and the
      success criterion or OWASP category it maps to. It has no dependencies, needs no build, and
      runs in about a second on a typical site.
    </p>

    <h2>Run it</h2>
    <CodeBlock language="bash" :code="run" />

    <h2>Run it as <code>npm run test civic</code></h2>
    <p>
      Set it up once. <code>--init</code> adds a test file for Vitest or Jest, or a
      <code>test</code> script when the project has none. An existing test runner is never
      rewritten.
    </p>
    <CodeBlock language="bash" :code="init" />

    <h2>Reading the report</h2>
    <CodeBlock language="text" :code="report" />
    <ul>
      <li><strong>error</strong>: a real barrier or vulnerability. Fails the run.</li>
      <li>
        <strong>warning</strong>: very likely a problem, but it depends on context. Does not fail
        the run unless you pass <code>--fail-on warning</code>.
      </li>
      <li><strong>info</strong>: hardening advice.</li>
    </ul>
    <p>
      Exit code <code>0</code> means no errors, <code>1</code> means findings at the
      <code>--fail-on</code> level, <code>2</code> means a usage error. That makes it usable
      directly in CI.
    </p>

    <h2>What it checks</h2>
    <p>
      Around forty rules in two groups. Accessibility covers images without <code>alt</code>,
      buttons and links without a name, generic link text, fields without a label, clickable
      elements without a keyboard path, skipped heading levels, iframes without a title, autoplaying
      media, tables without headers, a missing <code>lang</code> or title, zoom-blocking viewports,
      duplicate ids, new-tab links without a hint, and positive <code>tabindex</code>.
    </p>
    <p>
      Security covers <code>v-html</code> that is not sanitized, <code>innerHTML</code> and
      <code>eval</code>, <code>javascript:</code> URLs, hard-coded secrets (shown redacted),
      committed <code>.env</code> files, tokens in web storage, new-tab links without
      <code>noopener</code>, insecure <code>http://</code> resources, third-party requests,
      missing subresource integrity, <code>postMessage</code> with a wildcard target, unsandboxed
      iframes, inline event handlers, a missing Content Security Policy, and vulnerable
      dependencies from <code>npm audit</code>.
    </p>
    <p>
      The full rule table, with the level of every rule, is in
      <a href="https://github.com/fevamo/civic-ui/blob/main/docs/audit.md">docs/audit.md</a>.
    </p>

    <h2>Rendered pages</h2>
    <p>
      Static checks cannot see what JavaScript renders at runtime. If your build outputs HTML, also
      run axe-core on the built pages:
    </p>
    <CodeBlock language="bash" code="npm i -D jsdom axe-core && npm run build && npx civic-ui audit --rendered dist" />

    <h2>Options</h2>
    <div class="pg-table-wrap" tabindex="0">
      <table class="pg-table">
        <thead>
          <tr>
            <th scope="col">Option</th>
            <th scope="col">What it does</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>--init</code></td>
            <td>Set up <code>npm run test civic</code>.</td>
          </tr>
          <tr>
            <td><code>--only &lt;area&gt;</code></td>
            <td><code>accessibility</code> or <code>security</code>.</td>
          </tr>
          <tr>
            <td><code>--fail-on &lt;level&gt;</code></td>
            <td><code>error</code> (default), <code>warning</code> or <code>never</code>: sets the exit code.</td>
          </tr>
          <tr>
            <td><code>--min-severity &lt;level&gt;</code></td>
            <td>Hide lower findings in the report: <code>info</code> (default), <code>warning</code> or <code>error</code>.</td>
          </tr>
          <tr>
            <td><code>--ignore &lt;glob&gt;</code></td>
            <td>Skip matching files. Repeatable.</td>
          </tr>
          <tr>
            <td><code>--rendered [dir]</code></td>
            <td>Also run axe-core on built HTML. Default directory: <code>dist</code>.</td>
          </tr>
          <tr>
            <td><code>--no-npm-audit</code></td>
            <td>Skip the dependency check, which needs network access.</td>
          </tr>
          <tr>
            <td><code>--no-npm-audit-dev</code></td>
            <td>Check runtime dependencies only.</td>
          </tr>
          <tr>
            <td><code>--json</code></td>
            <td>Machine-readable output.</td>
          </tr>
          <tr>
            <td><code>--no-color</code></td>
            <td>Plain output.</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>
      By default the whole project is scanned, except <code>node_modules</code>,
      <code>dist</code>, <code>build</code>, <code>coverage</code>, minified files and test files.
    </p>

    <h2>Configuration</h2>
    <p>
      Use <code>civic-audit.config.json</code> in the project root, or a
      <code>civicAudit</code> key in <code>package.json</code>. <code>rules</code> accepts
      <code>"off"</code>, <code>"info"</code>, <code>"warning"</code> or <code>"error"</code> per
      rule id.
    </p>
    <CodeBlock language="json" :code="config" />
    <p>To silence one reviewed finding, put a comment on the line above it:</p>
    <CodeBlock language="html" :code="silence" />

    <h2>From code</h2>
    <CodeBlock :code="fromCode" />

    <h2>Limits</h2>
    <p>
      An automated audit finds a large share of real barriers, not all of them. It cannot judge
      whether alt text is meaningful, whether the focus order makes sense, or how a screen reader
      reads the page. Treat a clean run as the floor, then do the manual passes from
      <a href="/docs/accessibility">Accessibility</a>: keyboard only, a screen reader, and
      Lighthouse on the running site.
    </p>
  </div>
</template>
