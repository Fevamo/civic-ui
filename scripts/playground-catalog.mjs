// The playground's catalog: every exported component with the props, events
// and slots parsed from its source. A virtual module, so the API reference can
// never drift from the components it documents.
//
// Shared by vite.config.js (dev server and playground build) and
// vitest.config.js, so a test can import the same catalog the site renders.
import { fileURLToPath } from 'node:url'
import { collectComponents } from './component-index.mjs'

const root = new URL('../', import.meta.url)

export function playgroundCatalog() {
  const id = 'virtual:civic-catalog'
  return {
    name: 'civic-ui:playground-catalog',
    resolveId(source) {
      if (source === id) return '\0' + id
    },
    load(loadedId) {
      if (loadedId !== '\0' + id) return
      const { info } = collectComponents()
      const catalog = info
        .filter((c) => c.exported)
        .map((c) => {
          this.addWatchFile(fileURLToPath(new URL(c.file, root)))
          const kind = c.group === 'sections' ? 'section' : c.group === 'layout' ? 'layout' : 'component'
          return {
            name: c.name,
            kind,
            group: kind === 'component' ? c.group.replace('components/', '') : kind,
            summary: c.summary,
            file: c.file,
            props: c.propDetails,
            emits: c.emits,
            slots: c.slots
          }
        })
      return `export default ${JSON.stringify(catalog)}`
    }
  }
}
