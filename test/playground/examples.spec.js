// The playground's catalog is derived from the component sources, so these
// tests guard the two things that can silently go missing: an exported
// component without an example, and an example that throws when mounted.
import { describe, it, expect, afterEach } from 'vitest'
import { readdirSync } from 'node:fs'
import { mount } from '@vue/test-utils'
import { collectComponents } from '../../scripts/component-index.mjs'

const demos = import.meta.glob('../../playground/src/examples/*.vue', { eager: true })
const names = readdirSync('playground/src/examples')
  .filter((file) => file.endsWith('.vue'))
  .map((file) => file.replace('.vue', ''))
  .sort()

const exported = collectComponents()
  .info.filter((component) => component.exported)
  .map((component) => component.name)
  .sort()

describe('playground examples', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('has one example for every exported component and section', () => {
    expect(names).toEqual(exported)
  })

  for (const name of names) {
    it(`mounts the ${name} example`, () => {
      const demo = demos[`../../playground/src/examples/${name}.vue`]
      expect(demo, `missing example for ${name}`).toBeTruthy()
      const wrapper = mount(demo.default, {
        attachTo: document.body,
        global: { stubs: { transition: false } }
      })
      expect(wrapper.exists()).toBe(true)
      wrapper.unmount()
    })
  }
})
