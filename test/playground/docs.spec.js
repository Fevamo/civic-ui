// Documentation coverage: the playground is the public reference, so an
// export that no page mentions is a gap a visitor cannot work around. These
// tests fail when one appears, instead of leaving it to a review.
import { describe, it, expect } from 'vitest'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { collectComponents } from '../../scripts/component-index.mjs'
import { guides } from '../../playground/src/data/guides.js'

const exported = collectComponents().info.filter((component) => component.exported)
const kebab = (name) => name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()

const docFiles = readdirSync('docs', { recursive: true })
  .filter((file) => String(file).endsWith('.md'))
  .map((file) => join('docs', String(file)))

const playgroundSources = readdirSync('playground/src', { recursive: true })
  .filter((file) => /\.(vue|js)$/.test(String(file)))
  .map((file) => readFileSync(join('playground/src', String(file)), 'utf8'))
  .join('\n')

// Every name src/index.js exports that is not a component: composables,
// utilities and constants.
const indexSource = readFileSync('src/index.js', 'utf8')
const componentNames = new Set(exported.map((component) => component.name))
const functionNames = [...indexSource.matchAll(/export\s*\{([^}]+)\}/g)]
  .flatMap((match) => match[1].split(','))
  .map((name) => name.trim().split(/\s+as\s+/).pop())
  .filter((name) => name && !componentNames.has(name))

describe('documentation coverage', () => {
  it('names every exported component and section in docs/README.md', () => {
    const readme = readFileSync('docs/README.md', 'utf8')
    const missing = exported.filter((component) => !readme.includes(component.name)).map((c) => c.name)
    expect(missing).toEqual([])
  })

  it('has a doc page for every exported component and section', () => {
    const missing = exported.filter((component) => {
      const own = component.group === 'sections' ? `docs/sections/${kebab(component.name)}.md` : `docs/${component.group}/${kebab(component.name)}.md`
      if (existsSync(own)) return false
      // Grouped docs: AccordionItem lives in accordion.md, ToastContainer in
      // toast.md. The name has to appear in some page.
      return !docFiles.some((file) => readFileSync(file, 'utf8').includes(component.name))
    })
    expect(missing.map((c) => c.name)).toEqual([])
  })

  it('names every exported composable, utility and constant in the playground', () => {
    const missing = functionNames.filter((name) => !playgroundSources.includes(name))
    expect(missing).toEqual([])
  })

  it('has a page component for every guide', () => {
    const missing = guides.filter((guide) => !existsSync(`playground/src/docs/${guide.page}.vue`)).map((g) => g.page)
    expect(missing).toEqual([])
  })

  it('registers every guide page in DocPage.vue', () => {
    const source = readFileSync('playground/src/pages/DocPage.vue', 'utf8')
    const missing = guides.filter((guide) => !source.includes(`${guide.page}.vue`)).map((g) => g.page)
    expect(missing).toEqual([])
  })
})
