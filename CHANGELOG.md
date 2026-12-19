# Changelog

All notable changes to this project are documented in this file. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [1.3.1] - 2026-12-19

### Fixed

- npm publishing with provenance works again: `repository.url` in `package.json` uses the repository owner in its real case (`Fevamo/civic-ui`), which npm compares against the workflow run. The 1.3.0 tag was never published because this check failed.
- The build and test tooling uses patched versions of `cross-spawn`, `glob`, `minimatch` and `semver`: `eslint` and `vue-tsc` are updated and `overrides` cover the transitive copies, so the open Dependabot alerts are resolved. None of these packages ship in the published package.

## [1.3.0] - 2026-12-19

### Added

- A search page in the playground (`/search`) covering every component, section and guide. The term lives in the URL (`?q=`), so a result page can be shared and the back button works. Before this, the only filter searched the catalog page you were already on, so from a guide there was no way to find a component by name.
- Playground guides for the utility classes and for `civic-ui audit`. Both were documented in `docs/` but had no page on the site.
- The guides now name every exported helper: `getColorMode()`, `getResolvedColorMode()`, `resetColorMode()`, `COLOR_MODES`, `sectionThemes`, `themeRoles`, `resolveBackground()`, `getContrastRatio()`, `checkContrast()`, `ensureContrast()`, `CONTRAST` and `resetI18n()`. All of them were exported but appeared on no page.
- `test/playground/docs.spec.js` fails when an export is missing from `docs/README.md`, has no doc page, is not named in the playground, or when a guide has no page component.

### Changed

- The playground is generated from the component sources. One example file per export in `playground/src/examples/` is all a new component needs; the catalog row, live page, source block and props table follow from it, and the props, events and slots come from the same parser that writes `docs/component-index.md`.
- `robots.txt` and `sitemap.xml` are generated at build time from the catalog and the guide list (86 URLs), so the published site lists every page for crawlers.
- The playground header offers Search instead of GitHub, which the footer still links: three actions overflowed the bar at 320px.

### Fixed

- Section components (`SiteFooter`, `HeroSection`, `CtaBanner`, `StatsSection`, `Card` and the other theme-aware components) now update when `applyPalette()` or `resetPalette()` runs after they mounted. Their theme colors stayed on the shipped palette because the shared theme map changed without notifying Vue.
- `TopicSlider` puts a legibility scrim over every slide and enables `adaptiveText` by default, so white copy no longer sits directly on a bright photo with only a text shadow. Light slides use a white scrim with dark text, including the link, and the scrim follows the active palette (WCAG 1.4.3).
- Focus no longer falls to `<body>` when a focused control is removed: `AlertBanner` and standalone `Toast` take a `focusTarget`, `ToastContainer` moves focus to the next toast or its `focusTarget` (the main content by default), and `NotificationCenter` returns focus to its bell when "Mark all read" disappears (WCAG 2.4.3).
- `HeroSection` no longer starts its background video before checking `prefers-reduced-motion`: the video has no `autoplay` attribute, playback starts from script only without the preference, and the pause/play control matches the real state.
- `docs/README.md` names `AccordionItem` and `ToastContainer` in their parent entries, so a search for either name finds the page that documents it.

### Removed

- The playground's hand-written registry, its demo photos and video, and the interactive Theme tab. Palette configuration is documented in the Theming guide and through `generatePalette()`, which reports every contrast pairing it produces.
- The playground's web manifest and PNG icons. A documentation site does not need to be installable, and the icons went with the old design.

## [1.2.0] - 2026-12-04

### Changed

- Code and monospace text now use self-hosted IBM Plex Mono (SIL OFL, weights 400 and 600, Latin and Latin Extended subsets) instead of falling back to whatever monospace font the operating system happens to provide, which rendered unevenly across platforms. `--cui-font-mono` points at it, and `base.css` applies that token to `code`, `pre`, `kbd` and `samp`, so code samples and the playground's code blocks match the library's typeface with nothing to configure. The four files ship in `dist/fonts/` beside the other webfonts, so a `dist/civic-ui.css` copied by hand needs them next to it as well.

### Fixed

- `civic-ui audit` no longer prints the value of a hard-coded secret. The `hardcoded-secret` finding replaces the value in its snippet with `[redacted]` and keeps only the surrounding code, and the finding message no longer quotes the first characters of the key, so a leaked secret is not repeated into the terminal, the JSON output or a CI log.
- `useCookieConsent().accept()` only accepts every category when called without an argument (or with `null`). An invalid argument such as a category name or an array now throws a `TypeError` instead of being stored as full consent, so a typo cannot switch on every tracker. `<CookieConsent @accept="accept">` keeps working as documented: the component emits the event without a payload.
- `[data-cui-theme="dark"]` and `.cui-section--dark` now carry the full on-dark token set, including surfaces, muted and status text, borders and primary fills. A default `Card`, form field or menu inside a dark hero or footer no longer renders white text on a white surface, and `generatePalette()` derives the same set from the band color.

## [1.1.1] - 2026-11-04

### Changed

- Source Serif 4 ships as one variable font file per script for weights 600 and 700 instead of two identical copies.

### Fixed

- `civic-ui/style.css` no longer inlines all fonts as base64 (1.3 MB render-blocking stylesheet, about 150 kB now). The fonts ship as separate files in `dist/fonts/`, and the browser fetches only the subsets a page renders. A Content Security Policy no longer needs `font-src data:`. If you copy `dist/civic-ui.css` by hand instead of importing it through a bundler, copy `dist/fonts/` next to it.
- `HeroSection` loads its image with `fetchpriority="high"`, since it is usually the largest contentful paint.

## [1.1.0] - 2026-11-04

### Changed

- Default typeface is now IBM Plex Sans (self-hosted variable font, weights 100-700, upright and italic, widths 85%-100%) instead of Fira Sans. `--cui-heading-display-weight` defaults to `700`, the heaviest Plex weight. Set `--cui-font-sans` and add your own `@font-face` rules to keep Fira Sans.

## [1.0.0] - 2026-10-21

First public release of Civic UI.

[Unreleased]: https://github.com/fevamo/civic-ui/compare/v1.3.1...HEAD
[1.3.1]: https://github.com/fevamo/civic-ui/compare/v1.3.0...v1.3.1
[1.3.0]: https://github.com/fevamo/civic-ui/compare/v1.2.0...v1.3.0
[1.2.0]: https://github.com/fevamo/civic-ui/compare/v1.1.1...v1.2.0
[1.1.1]: https://github.com/fevamo/civic-ui/compare/v1.1.0...v1.1.1
[1.1.0]: https://github.com/fevamo/civic-ui/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/fevamo/civic-ui/releases/tag/v1.0.0
