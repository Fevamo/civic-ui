// The search page is the only way to reach a component from the guides, so
// these tests guard what makes it useful: every documented thing is in the
// index, and a plain word finds it.
import { describe, it, expect } from 'vitest'
import { searchEntries, searchIndex, catalog, guides } from '../../playground/src/data/catalog'

describe('playground search', () => {
  it('indexes every component, section and guide', () => {
    expect(searchIndex).toHaveLength(catalog.length + guides.length)
  })

  it('finds a component by name', () => {
    expect(searchEntries('Modal').map((item) => item.name)).toContain('Modal')
  })

  it('finds a component by what it does', () => {
    const names = searchEntries('table').map((item) => item.name)
    expect(names).toContain('DataTable')
  })

  it('finds a guide', () => {
    expect(searchEntries('theming').map((item) => item.href)).toContain('/docs/theming')
  })

  it('needs every word to match', () => {
    expect(searchEntries('dark mode').map((item) => item.href)).toContain('/docs/theming')
    expect(searchEntries('modal zzz')).toHaveLength(0)
  })

  it('ignores case and surrounding spaces', () => {
    expect(searchEntries('  MODAL  ').map((item) => item.name)).toContain('Modal')
  })

  it('returns nothing for an empty term', () => {
    expect(searchEntries('   ')).toHaveLength(0)
  })
})
