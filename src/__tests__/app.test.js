import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
import App from '../App.vue'
import router from '../router'
import { POSES } from '../consts/consts'

const sittingPoses = POSES.filter((pose) => pose.tags.includes('sitting'))

async function mountApp() {
  router.push('/')
  await router.isReady()
  const wrapper = mount(App, { global: { plugins: [createPinia(), router] } })
  await flushPromises()
  return wrapper
}

describe('App', () => {
  beforeEach(() => {
    localStorage.clear()
    // Pose JSON lives on S3; leave requests pending so tests never touch the network.
    vi.stubGlobal('fetch', vi.fn(() => new Promise(() => {})))
  })

  afterEach(() => vi.unstubAllGlobals())

  it('renders every pose with the default model', async () => {
    const wrapper = await mountApp()
    expect(wrapper.findAll('.pose-item')).toHaveLength(POSES.length)
    expect(wrapper.text()).toContain('Model: Emma Watson')
  })

  it('filters poses by tag and remembers the filter', async () => {
    expect(sittingPoses.length).toBeGreaterThan(0)
    expect(sittingPoses.length).toBeLessThan(POSES.length)

    const wrapper = await mountApp()
    const isSitting = (el) => el.text() === 'Sitting'
    await wrapper.findAll('main section > div').find(isSitting).trigger('click')
    expect(wrapper.findAll('.pose-item')).toHaveLength(sittingPoses.length)
    expect(JSON.parse(localStorage.getItem('activeFilters'))).toEqual(['sitting'])

    const reloaded = await mountApp()
    expect(reloaded.findAll('.pose-item')).toHaveLength(sittingPoses.length)
  })

  it('switches model and remembers the choice', async () => {
    const wrapper = await mountApp()
    await wrapper.find('img[alt="idris_elba"]').trigger('click')
    expect(wrapper.text()).toContain('Model: Idris Elba')
    expect(localStorage.getItem('selectedModel')).toBe('idris_elba')
  })
})
