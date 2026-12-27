import { beforeEach, describe, expect, it } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
import App from '../App.vue'
import router from '../router'

async function mountApp() {
  router.push('/')
  await router.isReady()
  const wrapper = mount(App, { global: { plugins: [createPinia(), router] } })
  await flushPromises()
  return wrapper
}

describe('App', () => {
  beforeEach(() => localStorage.clear())

  it('renders every pose with the default model', async () => {
    const wrapper = await mountApp()
    expect(wrapper.findAll('.pose-item')).toHaveLength(9)
    expect(wrapper.text()).toContain('Model: Emma Watson')
  })

  it('filters poses by tag and remembers the filter', async () => {
    const wrapper = await mountApp()
    const isSitting = (el) => el.text() === 'Sitting'
    await wrapper.findAll('main > div').find(isSitting).trigger('click')
    expect(wrapper.findAll('.pose-item')).toHaveLength(5)
    expect(JSON.parse(localStorage.getItem('activeFilters'))).toEqual(['sitting'])

    const reloaded = await mountApp()
    expect(reloaded.findAll('.pose-item')).toHaveLength(5)
  })

  it('switches model and remembers the choice', async () => {
    const wrapper = await mountApp()
    await wrapper.find('img[alt="idris_elba"]').trigger('click')
    expect(wrapper.text()).toContain('Model: Idris Elba')
    expect(localStorage.getItem('selectedModel')).toBe('idris_elba')
  })
})
