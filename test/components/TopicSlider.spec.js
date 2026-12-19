// WCAG 1.4.3: slide copy sits on a scrim, and adaptive text is on by default
// so light photos get the dark-on-light treatment without opting in.
import { describe, it, expect, beforeEach, vi } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { cwd } from 'node:process'
import TopicSlider from '../../src/sections/TopicSlider.vue'

const { loadImageTone } = vi.hoisted(() => ({ loadImageTone: vi.fn() }))
vi.mock('../../src/utils/imageTone', () => ({ loadImageTone }))

const items = [{ title: 'Housing', text: 'Affordable homes.', image: '/a.jpg' }]

describe('TopicSlider contrast', () => {
  beforeEach(() => {
    loadImageTone.mockReset()
    loadImageTone.mockResolvedValue('light')
  })

  it('samples slide images by default and flips a light slide', async () => {
    const wrapper = mount(TopicSlider, { props: { items } })
    await flushPromises()
    expect(loadImageTone).toHaveBeenCalledWith('/a.jpg')
    expect(wrapper.find('.cui-topic-slider__slide').classes()).toContain('cui-topic-slider__slide--light-bg')
  })

  it('leaves the dark treatment when adaptiveText is turned off', async () => {
    const wrapper = mount(TopicSlider, { props: { adaptiveText: false, items } })
    await flushPromises()
    expect(loadImageTone).not.toHaveBeenCalled()
    expect(wrapper.find('.cui-topic-slider__slide').classes()).not.toContain('cui-topic-slider__slide--light-bg')
  })

  it('puts a navy scrim over dark slides and a white scrim over light ones', () => {
    const sfc = readFileSync(join(cwd(), 'src/sections/TopicSlider.vue'), 'utf8')
    const css = sfc.slice(sfc.indexOf('<style')).replace(/\/\*[\s\S]*?\*\//g, '')
    const rule = (selector) => {
      const start = css.indexOf(`${selector} {`)
      expect(start, `${selector} rule missing`).toBeGreaterThan(-1)
      return css.slice(start, css.indexOf('}', start))
    }

    const dark = rule('.cui-topic-slider__media::after')
    expect(dark).toMatch(/linear-gradient/)
    expect(dark).toMatch(/color-mix\(in srgb, var\(--cui-color-navy\)/)

    const light = rule('.cui-topic-slider__slide--light-bg .cui-topic-slider__media::after')
    expect(light).toMatch(/linear-gradient/)
    expect(light).toMatch(/color-mix\(in srgb, var\(--cui-color-white\)/)

    expect(rule('.cui-topic-slider__slide--light-bg .cui-topic-slider__content')).toMatch(/color: var\(--cui-color-navy\)/)
  })
})
