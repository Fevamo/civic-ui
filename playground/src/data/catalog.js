// The catalog is assembled from two sources, both derived at build time:
// the component API comes from the parser behind docs/component-index.md
// (virtual module, see vite.config.js), and a live example is picked up from
// src/examples/<ComponentName>.vue. Adding a component plus its example is
// all it takes to get a documented page; nothing here needs editing.
import api from 'virtual:civic-catalog'

const demoModules = import.meta.glob('../examples/*.vue', { eager: true })
const sourceModules = import.meta.glob('../examples/*.vue', { eager: true, query: '?raw', import: 'default' })

export const componentGroups = [
  { key: 'button', label: 'Buttons' },
  { key: 'forms', label: 'Forms' },
  { key: 'content', label: 'Content' },
  { key: 'feedback', label: 'Feedback' },
  { key: 'navigation', label: 'Navigation' },
  { key: 'overlay', label: 'Overlays' }
]

const groupOrder = (entry) => {
  if (entry.kind === 'component') {
    const i = componentGroups.findIndex((g) => g.key === entry.group)
    return i === -1 ? componentGroups.length : i
  }
  return 0
}

// Short, user-facing summaries for the catalog rows. The parser's first
// sentence is precise but often a fragment (or empty when the source header
// starts with a list). These are checked against each component's behaviour.
const descriptions = {
  AppButton: 'Button or link, eight variants, three sizes',
  ButtonGroup: 'Joins several buttons into one segmented control',
  CloseButton: 'The dismiss button used by Alert, Modal and Toast',
  ColorModeToggle: 'Switches the page between light and dark',
  Accordion: 'One-at-a-time FAQ panels built from AccordionItem',
  AccordionItem: 'A single collapsible panel inside an Accordion',
  Avatar: 'Photo avatar with initials fallback and an optional presence dot',
  Card: 'Teaser, list row, person, job or download card in one component',
  Carousel: 'Scroll-snap slider with one slide in view',
  Collapse: 'A single show/hide panel with an accessible trigger',
  ConsentEmbed: 'Video, map or iframe that loads only after consent',
  DataTable: 'Sortable, selectable data table without dependencies',
  DescriptionList: 'Term and value pairs as a semantic description list',
  EmptyState: 'Zero-data panel with an optional action',
  ImageGallery: 'Thumbnail grid that opens a lightbox',
  ListGroup: 'Vertical list of linked or stateful rows',
  Quote: 'Pull-quote with source and optional avatar',
  StatCard: 'A key figure, with trend, goal or highlight styling',
  SvgImage: 'SVG rendered like an image, optionally recolored for contrast',
  Timeline: 'Vertical sequence of dated events',
  Toolbar: 'Layout row for filters and actions, with start and end slots',
  Alert: 'Inline message with variants and optional dismissal',
  Badge: 'Small status or count label',
  Placeholder: 'Skeleton block for loading states',
  ProgressBar: 'Horizontal progress indicator',
  Spinner: 'Loading indicator with an accessible label',
  StatusDot: 'Compact presence indicator with a text label',
  Toast: 'Transient notification rendered by ToastContainer',
  ToastContainer: 'Mounts the global toast queue once',
  Checkbox: 'Boolean or grouped checkbox with hint and error',
  FileUpload: 'Drag-and-drop file picking with a file list',
  InputGroup: 'Shares one border between a control and its addons',
  Radio: 'A single radio button',
  RadioGroup: 'Labeled fieldset of radios with hint and error',
  RangeSlider: 'Numeric range with a live value readout',
  SearchField: 'Site search input with a search event',
  Select: 'Styled native select with label, hint and error',
  Switch: 'Boolean toggle for settings',
  TagInput: 'Free-text chips with validation and limits',
  TextInput: 'Single-line, multiline or floating-label text field',
  BackToTop: 'Fixed button that returns to the top of the page',
  Breadcrumb: 'Trail of links to the current page',
  Dropdown: 'Trigger and panel primitive with outside-click handling',
  LanguageSwitcher: 'Plain-text language toggle for a utility strip',
  Navbar: 'Top navigation with an automatic mobile drawer',
  NotificationCenter: 'Bell menu with unread items for a webapp header',
  Pagination: 'Numeric pager with a controlled model',
  ScrollspyNav: 'In-page nav that marks the section in view',
  Sidebar: 'Vertical app navigation for AppShell',
  Tabs: 'Tab list and panel with full keyboard support',
  CookieConsent: 'Consent banner with equally weighted choices',
  Lightbox: 'Full-screen image viewer with keyboard and swipe',
  Modal: 'Dialog, drawer or bottom sheet with focus trap',
  Popover: 'Click-triggered panel with a title and body',
  Tooltip: 'Hover and focus hint, positioned in CSS',
  AppShell: 'Sidebar, top bar and content for webapp screens',
  AlertBanner: 'Full-width announcement strip above the page',
  AppointmentSection: 'Request form paired with a direct-contact panel',
  CtaBanner: 'Full-width band with one strong call to action',
  FaqSection: 'Heading, intro and an accordion of questions',
  HeroSection: 'Full-bleed hero with image, video or color field',
  ListSection: 'Searchable article, job or download list',
  MediaTextSection: 'Split image and text, or a feature list',
  NewsletterSection: 'Email subscribe block',
  PageIntro: 'Kicker, heading and lead paragraph for a page',
  RelatedLinks: 'Box of related links at the end of content',
  SiteFooter: 'Multi-column footer with contact and legal links',
  SiteHeader: 'Optional utility bar plus the main navigation',
  StatsSection: 'Row of key figures on a themeable band',
  StepsSection: 'Numbered list, connected chain or checklist grid',
  TeaserGrid: 'Intro plus a grid of teaser or person cards',
  TestimonialSection: 'Quote grid or a single featured quote',
  TopBar: 'Thin utility strip above the main navigation',
  TopicSlider: 'Full-bleed image carousel of topics'
}

export const catalog = api
  .map((entry) => ({
    ...entry,
    summary: descriptions[entry.name] ?? entry.summary,
    href: entry.kind === 'section' ? `/sections/${entry.name}` : `/components/${entry.name}`,
    demo: demoModules[`../examples/${entry.name}.vue`]?.default ?? null,
    source: sourceModules[`../examples/${entry.name}.vue`] ?? ''
  }))
  .sort((a, b) => groupOrder(a) - groupOrder(b) || a.name.localeCompare(b.name))

export const byName = new Map(catalog.map((entry) => [entry.name, entry]))

// "Components" includes the layout shell (AppShell); it is a component for
// consumers even though it lives in its own source folder.
export const entriesOf = (kind) =>
  kind === 'component' ? catalog.filter((entry) => entry.kind !== 'section') : catalog.filter((entry) => entry.kind === kind)

export const groupsOf = (kind) => {
  if (kind !== 'component') return [{ key: kind, label: '', entries: entriesOf(kind) }]
  return [
    ...componentGroups.map((group) => ({
      ...group,
      entries: catalog.filter((entry) => entry.kind === 'component' && entry.group === group.key)
    })),
    { key: 'layout', label: 'Layout', entries: catalog.filter((entry) => entry.kind === 'layout') }
  ].filter((group) => group.entries.length)
}

export const groupLabel = (entry) => {
  if (entry.kind === 'section') return 'Section'
  if (entry.kind === 'layout') return 'Layout'
  return componentGroups.find((g) => g.key === entry.group)?.label ?? entry.group
}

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

export const guideFor = (slug) => guides.find((guide) => guide.slug === slug)

// One flat list for the search page: every component, section and guide with
// the words a visitor is likely to type. Built from the same sources as the
// catalog, so a new component or guide is searchable without an edit here.
export const searchIndex = [
  ...catalog.map((entry) => ({
    name: entry.name,
    text: entry.summary,
    href: entry.href,
    kind: entry.kind === 'section' ? 'Section' : entry.kind === 'layout' ? 'Layout' : 'Component'
  })),
  ...guides.map((guide) => ({
    name: guide.title,
    text: guide.summary,
    href: `/docs/${guide.slug}`,
    kind: 'Guide'
  }))
]

// Every word must appear somewhere in the entry, so "form label" finds the
// form components and "dark mode" finds the theming guide. A name match
// sorts above a match in the summary only.
export function searchEntries(term) {
  const needle = term.trim().toLowerCase()
  if (!needle) return []
  const words = needle.split(/\s+/)
  return searchIndex
    .filter((item) => {
      const haystack = `${item.name} ${item.text} ${item.kind}`.toLowerCase()
      return words.every((word) => haystack.includes(word))
    })
    .sort((a, b) => {
      const aName = a.name.toLowerCase().includes(needle) ? 0 : 1
      const bName = b.name.toLowerCase().includes(needle) ? 0 : 1
      return aName - bName || a.name.localeCompare(b.name)
    })
}

export const counts = {
  components: entriesOf('component').length,
  sections: entriesOf('section').length,
  guides: guides.length
}
