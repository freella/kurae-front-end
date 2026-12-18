import { describe, it, expect, beforeEach, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import HeroSection from '../../src/components/landing/HeroSection.vue'
import KuraAiSection from '../../src/components/landing/KuraAiSection.vue'
import KuraAiFloatingWidget from '../../src/components/global/KuraAiFloatingWidget.vue'
import LandingAbout from '../../src/components/landing/LandingAbout.vue'
import VitalisHighlight from '../../src/components/landing/VitalisHighlight.vue'
import KuraePreloader from '../../src/components/global/KuraePreloader.vue'
import CookieConsent from '../../src/components/global/CookieConsent.vue'
import { createMemoryHistory, createRouter } from 'vue-router'
import FaqView from '../../src/views/FaqView.vue'
import ServicesView from '../../src/views/ServicesView.vue'
import BlogView from '../../src/views/BlogView.vue'
import ContactView from '../../src/views/ContactView.vue'
import AboutView from '../../src/views/AboutView.vue'
import NotFoundView from '../../src/views/NotFoundView.vue'
import { useConsent } from '../../src/composables/useConsent'
import { useKuraAiChat } from '../../src/composables/useKuraAiChat'

function createMemoryStorage(): Storage {
  const store = new Map<string, string>()
  return {
    get length() {
      return store.size
    },
    clear: () => store.clear(),
    getItem: (key: string) => store.get(key) ?? null,
    key: (index: number) => Array.from(store.keys())[index] ?? null,
    removeItem: (key: string) => {
      store.delete(key)
    },
    setItem: (key: string, value: string) => {
      store.set(key, String(value))
    },
  }
}

const globalMountOptions = {
  stubs: {
    'router-link': {
      template: '<a><slot /></a>',
    },
  },
}

describe('Nova estrutura da Home e rotas dedicadas', () => {
  beforeEach(() => {
    Object.defineProperty(window, 'sessionStorage', {
      value: createMemoryStorage(),
      configurable: true,
    })
    Object.defineProperty(window, 'localStorage', {
      value: createMemoryStorage(),
      configurable: true,
    })
    if (typeof window.IntersectionObserver === 'undefined') {
      class MockIntersectionObserver {
        observe() {}
        unobserve() {}
        disconnect() {}
      }
      Object.defineProperty(window, 'IntersectionObserver', {
        value: MockIntersectionObserver,
        configurable: true,
      })
      Object.defineProperty(globalThis, 'IntersectionObserver', {
        value: MockIntersectionObserver,
        configurable: true,
      })
    }
    const { resetConversation, closeWidget } = useKuraAiChat()
    resetConversation()
    closeWidget()
  })

  it('renderiza o Hero institucional da Kurae', () => {
    const wrapper = mount(HeroSection)
    expect(wrapper.text()).toContain('Soluções que nascem do cuidado')
    expect(wrapper.text()).toContain('Conversar com a Kura AI')
    expect(wrapper.text()).toContain('Conhecer nossos serviços')
  })

  it('permite expandir a equipe multidisciplinar no bloco Quem somos', async () => {
    const wrapper = mount(LandingAbout)
    expect(wrapper.find('#kurae-team-grid').exists()).toBe(false)

    await wrapper.find('button[aria-controls="kurae-team-grid"]').trigger('click')
    expect(wrapper.find('#kurae-team-grid').exists()).toBe(true)
    expect(wrapper.text()).toContain('Carlos Lemos')
  })

  it('alterna os módulos interativos da Rede Vitalis', async () => {
    const wrapper = mount(VitalisHighlight)
    const tabs = wrapper.findAll('button[role="tab"]')
    expect(tabs.length).toBe(3)

    await tabs[1]!.trigger('click')
    expect(wrapper.text()).toContain('Scribing clínico durante o atendimento')
  })

  it('envia sugestão de prompt no chat da Kura AI', async () => {
    const wrapper = mount(KuraAiSection, { global: globalMountOptions })
    const promptButtons = wrapper.findAll('button[type="button"]')
    await promptButtons[0]!.trigger('click')

    expect(wrapper.text()).toContain('Como a Kurae aplica IA na prática?')
  })

  it('abre e fecha o widget flutuante da Kura AI no mobile', async () => {
    const { acceptAll } = useConsent()
    acceptAll()

    const wrapper = mount(KuraAiFloatingWidget, { global: globalMountOptions })
    const fab = wrapper.find('button[aria-label="Abrir chat Kura AI"]')
    expect(fab.exists()).toBe(true)
    expect(wrapper.find('[role="dialog"]').exists()).toBe(false)

    await fab.trigger('click')
    expect(wrapper.find('[role="dialog"]').exists()).toBe(true)
    expect(wrapper.text()).toContain('Demonstração guiada')

    const closeBtn = wrapper.find('button[aria-label="Fechar Kura AI"]')
    await closeBtn.trigger('click')
    expect(wrapper.find('[role="dialog"]').exists()).toBe(false)
  })

  it('exibe o preloader da marca na primeira visita e permite pular', async () => {
    vi.useFakeTimers()
    const wrapper = mount(KuraePreloader)
    await wrapper.vm.$nextTick()

    expect(wrapper.find('[role="status"]').exists()).toBe(true)
    await wrapper.find('button').trigger('click')
    expect(window.sessionStorage.getItem('kurae_intro_seen_v1')).toBe('1')

    vi.advanceTimersByTime(400)
    await wrapper.vm.$nextTick()
    expect(wrapper.find('[role="status"]').exists()).toBe(false)
    vi.useRealTimers()
  })

  it('controla consentimento LGPD de métricas', async () => {
    const { reopenBanner, analyticsAllowed } = useConsent()
    reopenBanner()

    const wrapper = mount(CookieConsent, { global: globalMountOptions })
    expect(wrapper.find('aside').exists()).toBe(true)
    expect(analyticsAllowed.value).toBe(false)

    await wrapper.findAll('button')[1]!.trigger('click')
    expect(analyticsAllowed.value).toBe(true)
  })

  it('filtra perguntas na página de FAQ e exibe os 4 modelos em Serviços', async () => {
    const faqWrapper = mount(FaqView, { global: globalMountOptions })
    await faqWrapper.find('input#faq-search').setValue('Vitalis')
    expect(faqWrapper.text()).toContain('Rede Vitalis')

    const servicesWrapper = mount(ServicesView, { global: globalMountOptions })
    expect(servicesWrapper.text()).toContain('Discovery & Diagnóstico')
    expect(servicesWrapper.text()).toContain('Managed AI Services')
    expect(servicesWrapper.text()).toContain('Monte sua solução')

    const switches = servicesWrapper.findAll('button[role="switch"]')
    expect(switches.length).toBeGreaterThan(0)
    await switches[2]!.trigger('click')
    expect(switches[2]!.attributes('aria-checked')).toBe('true')
  })

  it('renderiza Blog com busca/filtro e Contato com assunto pré-selecionado', async () => {
    const router = createRouter({
      history: createMemoryHistory(),
      routes: [
        { path: '/blog', component: BlogView },
        { path: '/blog/:slug', component: { template: '<div />' } },
        { path: '/contato', component: ContactView },
        { path: '/sobre', component: AboutView },
        { path: '/servicos', component: ServicesView },
        { path: '/faq', component: FaqView },
        { path: '/privacidade', component: { template: '<div />' } },
        { path: '/termos', component: { template: '<div />' } },
        { path: '/', component: { template: '<div />' } },
      ],
    })

    await router.push('/blog')
    await router.isReady()
    const blogWrapper = mount(BlogView, { global: { plugins: [router] } })
    expect(blogWrapper.text()).toContain('Blog Kurae')
    expect(blogWrapper.text()).toContain('Artigos recentes')

    await router.push('/contato?assunto=Rede%20Vitalis')
    const contactWrapper = mount(ContactView, { global: { plugins: [router] } })
    expect(contactWrapper.text()).toContain('Entre em contato')
    const select = contactWrapper.find('select#contact-subject').element as HTMLSelectElement
    expect(select.value).toBe('Rede Vitalis')

    const aboutWrapper = mount(AboutView, { global: { plugins: [router] } })
    expect(aboutWrapper.text()).toContain('Missão, Visão e Valores')
    expect(aboutWrapper.text()).toContain('Quer fazer parte dessa história?')
  })

  it('renderiza a página 404 com atalhos institucionais', () => {
    const wrapper = mount(NotFoundView, { global: globalMountOptions })
    expect(wrapper.text()).toContain('Erro 404')
    expect(wrapper.text()).toContain('Página não encontrada')
    expect(wrapper.text()).toContain('Voltar para o início')
    expect(wrapper.text()).toContain('Página anterior')
    expect(wrapper.text()).toContain('Fale conosco')
  })
})
