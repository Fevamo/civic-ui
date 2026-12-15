---
name: civic-ui
description: Build accessible Vue 3 interfaces with Civic UI, a component library for public-sector and institutional websites. Install it, register links and language, use design tokens and page sections, and look up the real props before you write a component.
---

# Civic UI

Use Civic UI when a Vue 3 project needs accessible, privacy-friendly UI for a public-sector or institutional website. It requires Vue 3.4 or later and has no runtime dependencies besides Vue.

## Install

```bash
npm install civic-ui vue
```

Register all components as `Cui*` names, which templates use in kebab case:

```js
import CivicUI from 'civic-ui'
createApp(App).use(CivicUI)
// <cui-button>, <cui-hero-section>, <cui-data-table>
```

Or import only what you use:

```vue
<script setup>
import { AppButton, Card, HeroSection } from 'civic-ui'
</script>
```

The entry point loads the stylesheet. To load it yourself or replace it, import from `civic-ui/unstyled` and then `civic-ui/style.css`.

## Set up the project once

```js
import { configureLinks, configureI18n } from 'civic-ui'
import { de } from 'civic-ui/locales'

configureLinks({ linkComponent: RouterLink }) // router links for internal paths
configureI18n(de) // optional, English is the default
```

## Style through tokens, not overrides

- Use `var(--cui-*)` tokens. The raw palette is `--cui-color-*`; semantic tokens are `--cui-text`, `--cui-bg`, `--cui-surface`, `--cui-primary`, `--cui-accent`, `--cui-link`, `--cui-focus-ring` and `--cui-border`.
- The root font size is 10px based, so `1.6rem` is 16px.
- Dark mode is `data-cui-mode="light|dark|auto"` on `<html>`. Do not set text and background colours by hand.
- Page sections take one `background` prop: a theme key (`navy`, `teal`, `purple`, `violet`, `sky`, `gold`, `anthracite`, `light`), a role alias or a CSS colour.

## Rules

- Look up the component page before you use a component. Paths are `https://civic.fevamo.de/components/<Name>` and `https://civic.fevamo.de/sections/<Name>`; each page lists the real props, allowed values, defaults, events and slots. Do not guess prop names.
- Never add a request to another host. Put video, maps and other third-party embeds in `ConsentEmbed`.
- Build overlays on `Modal`. It brings the focus trap, scroll lock, Escape handling and focus return.
- Keep WCAG 2.2 AA behaviour: visible focus, labels for every control, `prefers-reduced-motion` and `forced-colors` support.
- Support both light and dark mode and check contrast for both.

## Where to read more

- [Getting started](https://civic.fevamo.de/docs/getting-started)
- [Theming](https://civic.fevamo.de/docs/theming)
- [Accessibility](https://civic.fevamo.de/docs/accessibility)
- [Security](https://civic.fevamo.de/docs/security)
- [Component catalog](https://civic.fevamo.de/components)
