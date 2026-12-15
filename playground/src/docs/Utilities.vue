<script setup>
import CodeBlock from '../components/CodeBlock.vue'

const page = `<section class="cui-section cui-section--paper">
  <div class="cui-container cui-grid cui-grid--aside">
    <div class="cui-prose">
      <span class="cui-eyebrow cui-eyebrow--lined">Bylaws</span>
      <h1>Bylaws of the association</h1>
      <p class="cui-lead">Adopted by the general meeting on 12 March.</p>
      ...long text...
    </div>
    <aside class="cui-sticky">...facts box, donation card, table of contents...</aside>
  </div>
</section>`

const row = `<div class="cui-cluster">
  <AppButton>Save</AppButton>
  <AppButton variant="outline">Cancel</AppButton>
</div>`

const hidden = `<button type="button" class="cui-close">
  <span aria-hidden="true">&times;</span>
  <span class="cui-visually-hidden">Close dialog</span>
</button>`
</script>

<template>
  <div>
    <p>
      A small set of layout and text classes ships with the stylesheet, so a page can be assembled
      from sections and components without new CSS for every project. The set is deliberately small:
      this is a component library, not a utility framework. Every value reads a design token, so the
      classes follow a configured palette and dark mode.
    </p>

    <h2>Layout</h2>
    <div class="pg-table-wrap" tabindex="0">
      <table class="pg-table">
        <thead>
          <tr>
            <th scope="col">Class</th>
            <th scope="col">What it does</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>.cui-container</code></td>
            <td>
              The shared content width every section uses: at most <code>--cui-container-max</code>,
              <code>--cui-gutter</code> side padding, centered.
            </td>
          </tr>
          <tr>
            <td><code>.cui-container--narrow</code></td>
            <td>A narrow centered column, for long text or a form on its own.</td>
          </tr>
          <tr>
            <td><code>.cui-section</code></td>
            <td>
              Vertical section padding from <code>--cui-section-padding</code>. Set the token on
              <code>:root</code> or a wrapper for roomier or denser pages.
            </td>
          </tr>
          <tr>
            <td><code>.cui-section--subtle</code></td>
            <td>A sunken band (<code>--cui-bg-subtle</code>).</td>
          </tr>
          <tr>
            <td><code>.cui-section--paper</code></td>
            <td>A paper band (<code>--cui-surface</code>), useful between subtle bands.</td>
          </tr>
          <tr>
            <td><code>.cui-section--dark</code></td>
            <td>
              A dark band. It carries the same tokens as
              <code>[data-cui-theme="dark"]</code>, so headings, links, focus rings and outline
              buttons inside switch to light ink on their own.
            </td>
          </tr>
          <tr>
            <td><code>.cui-grid</code></td>
            <td>A responsive auto-fit grid: cards at least 260px wide, or full width when narrow.</td>
          </tr>
          <tr>
            <td><code>.cui-grid--2</code> / <code>--3</code> / <code>--4</code></td>
            <td>Fixed column counts from 900px up. A short row still fills its columns.</td>
          </tr>
          <tr>
            <td><code>.cui-grid--aside</code></td>
            <td>
              Main column plus sidebar from 900px up, stacked below.
              <code>.cui-grid--aside-start</code> puts the narrow column first.
            </td>
          </tr>
          <tr>
            <td><code>.cui-stack</code></td>
            <td>A vertical flex column with <code>--cui-space-4</code> gaps.</td>
          </tr>
          <tr>
            <td><code>.cui-cluster</code></td>
            <td>A wrapping horizontal row with <code>--cui-space-3</code> gaps, for a row of buttons.</td>
          </tr>
          <tr>
            <td><code>.cui-sticky</code></td>
            <td><code>position: sticky</code>, offset below a sticky Navbar.</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>
      Every grid track is <code>minmax(0, 1fr)</code>, so a long word, URL or account number wraps
      inside its column instead of pushing the grid past the container edge.
    </p>
    <CodeBlock :code="page" />

    <h3>Sticky elements and in-page anchors</h3>
    <p>
      A sticky <code>Navbar</code> publishes its height as <code>--cui-navbar-height</code> on
      <code>&lt;html&gt;</code>. <code>.cui-sticky</code> sticks that far down, and the root
      <code>scroll-padding-top</code> uses the same value, so a jump to <code>#section</code> lands
      below the bar instead of underneath it. Without a sticky Navbar the variable is
      <code>0px</code>. For a header of your own, set <code>--cui-navbar-height</code> yourself.
    </p>

    <h2>Text</h2>
    <div class="pg-table-wrap" tabindex="0">
      <table class="pg-table">
        <thead>
          <tr>
            <th scope="col">Class</th>
            <th scope="col">What it does</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>.cui-prose</code></td>
            <td>
              Long running text: statutes, reports, articles, CMS rich text. Caps the measure at
              <code>--cui-prose-max</code> and adds vertical rhythm, list spacing, responsive
              images, a quote style and full-width tables.
            </td>
          </tr>
          <tr>
            <td><code>.cui-lead</code></td>
            <td>
              The larger intro paragraph under a page or section title. Section intros read the
              same tokens.
            </td>
          </tr>
          <tr>
            <td><code>.cui-eyebrow</code></td>
            <td>
              A small uppercase label above a heading. Every section and card eyebrow uses this
              class, so one token restyles all of them.
            </td>
          </tr>
          <tr>
            <td><code>.cui-eyebrow--lined</code></td>
            <td>The eyebrow with a short rule in front of it.</td>
          </tr>
          <tr>
            <td><code>.cui-label</code></td>
            <td>A small uppercase field label in muted text: above a value in a facts box.</td>
          </tr>
          <tr>
            <td><code>.cui-text-center</code></td>
            <td>Centers text.</td>
          </tr>
          <tr>
            <td><code>.cui-align-left</code> / <code>-center</code> / <code>-right</code></td>
            <td>Aligns a section intro block: moves the block with its text.</td>
          </tr>
          <tr>
            <td><code>.cui-visually-hidden</code></td>
            <td>
              Hides content visually but keeps it for screen readers. Use it instead of a
              project-specific <code>.sr-only</code>.
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <CodeBlock :code="row" />
    <CodeBlock :code="hidden" />

    <h2>Next</h2>
    <ul>
      <li><a href="/docs/theming">Theming</a>: the tokens these classes read.</li>
      <li><a href="/components">Components</a>: the building blocks that already use them.</li>
    </ul>
  </div>
</template>
