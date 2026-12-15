// The guides, as plain data: no Vue import and no virtual module, so the
// sitemap plugin in the build can read the same list the playground renders.
// `page` names the component in playground/src/docs/ that DocPage.vue mounts.
export const guides = [
  {
    slug: 'getting-started',
    title: 'Getting started',
    summary: 'Install the package, register the components and build a first page.',
    page: 'GettingStarted'
  },
  {
    slug: 'theming',
    title: 'Theming',
    summary: 'Design tokens, palette generation, section themes, dark mode and fonts.',
    page: 'Theming'
  },
  {
    slug: 'accessibility',
    title: 'Accessibility',
    summary: 'What the library implements against WCAG 2.2 AA, EN 301 549 and BITV 2.0.',
    page: 'Accessibility'
  },
  {
    slug: 'security',
    title: 'Security',
    summary: 'The two untrusted-data sinks, the sanitizers, and recommended headers.',
    page: 'Security'
  },
  {
    slug: 'composables',
    title: 'Composables',
    summary: 'Toast, cookie consent, color mode, focus trap and the rest.',
    page: 'Composables'
  },
  {
    slug: 'utilities',
    title: 'Utilities',
    summary: 'The layout and text classes that ship with the stylesheet.',
    page: 'Utilities'
  },
  {
    slug: 'audit',
    title: 'Project audit',
    summary: 'Check your own project for accessibility and security problems.',
    page: 'Audit'
  }
]
