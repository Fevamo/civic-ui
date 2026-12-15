# Civic UI playground

The live catalog at [civic.fevamo.de](https://civic.fevamo.de), and the documentation that ships with it.

```bash
npm run dev
```

opens it at `http://localhost:5173`.

## How it is put together

- `src/examples/`: one self-contained `<script setup>` component per exported component and section, named exactly after it. Each is rendered live on its page and shown as the copy-pasteable source (`?raw`), so the two cannot drift.
- `src/data/catalog.js`: picks up those examples and the API data from the virtual `civic-catalog` module in `vite.config.js`. That module runs the same parser as `scripts/component-index.mjs`, so props, events and slots are generated from the `.vue` source.
- `src/pages/`: home, catalog overview, component/section detail, guides and the full-page demo route.
- `src/docs/`: the five guides as Vue components. Their code samples are plain strings rendered by `CodeBlock`.
- `src/router.js`: a small path router for `/`, `/components`, `/sections`, `/docs`, their detail pages and `/demo/:name`. GitHub Pages deep links are restored by `public/404.html` and the script in `index.html`.
- `public/`: static files served from the site root. `llms.txt` summarises the docs for LLMs, `agent-skill.md` is the Markdown skill for coding agents, and `.well-known/ard.json` is the ARD manifest that points to it (both checked by the Lighthouse agentic browsing audits).

## Adding a component to the catalog

1. Export it from `src/index.js`.
2. Add `src/examples/<ComponentName>.vue` with a realistic, self-contained example.
3. That is it: the catalog row, live page, source block and API table appear automatically.

`test/playground/examples.spec.js` checks that every export has an example and that every example mounts.
