import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import { useAuthStore } from '@/store/auth.store'
import { getBlogPostBySlug } from '@/data/blog'

const SITE_URL = 'https://kurae.com.br'
const DEFAULT_TITLE = 'Kurae Solutions — Soluções que nascem do cuidado'
const DEFAULT_DESCRIPTION =
  'Software house especializada em produtos digitais, automações inteligentes e inteligência artificial aplicada a negócios e operações críticas.'

function upsertMetaTag(
  selector: string,
  attribute: 'name' | 'property',
  key: string,
  content: string,
) {
  if (typeof document === 'undefined') return
  let tag = document.head.querySelector<HTMLMetaElement>(selector)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attribute, key)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

function upsertCanonical(href: string | null) {
  if (typeof document === 'undefined') return
  const existing = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!href) {
    existing?.remove()
    return
  }
  const link = existing ?? document.createElement('link')
  if (!existing) {
    link.setAttribute('rel', 'canonical')
    document.head.appendChild(link)
  }
  link.setAttribute('href', href)
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth',
      }
    }
    return { top: 0 }
  },
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: {
        title: DEFAULT_TITLE,
        description: DEFAULT_DESCRIPTION,
      },
    },
    {
      path: '/sobre',
      alias: '/about',
      name: 'about',
      component: () => import('../views/AboutView.vue'),
      meta: {
        title: 'Quem Somos | Kurae Solutions',
        description:
          'Conheça a história, a missão e a equipe multidisciplinar da Kurae Solutions em Belém (PA).',
      },
    },
    {
      path: '/servicos',
      alias: ['/modelos', '/produtos'],
      name: 'services',
      component: () => import('../views/ServicesView.vue'),
      meta: {
        title: 'Serviços e Modelos de Atuação | Kurae Solutions',
        description:
          'Discovery & Diagnóstico, Desenvolvimento Sob Medida, Managed AI Services e licenciamento da Rede Vitalis.',
      },
    },
    {
      path: '/blog',
      name: 'blog',
      component: () => import('../views/BlogView.vue'),
      meta: {
        title: 'Blog | Kurae Solutions',
        description:
          'Artigos sobre inteligência artificial aplicada, arquitetura API-First, LGPD by design e cases reais da Kurae.',
      },
    },
    {
      path: '/blog/:slug',
      name: 'blog-post',
      component: () => import('../views/BlogPostView.vue'),
      meta: {
        title: 'Artigo | Blog Kurae Solutions',
        description:
          'Leitura técnica sobre software, dados e inteligência artificial aplicada pela equipe da Kurae Solutions.',
      },
    },
    {
      path: '/contato',
      name: 'contact',
      component: () => import('../views/ContactView.vue'),
      meta: {
        title: 'Fale Conosco | Kurae Solutions',
        description:
          'Agende um diagnóstico técnico ou envie sua demanda de software e IA para a equipe da Kurae Solutions.',
      },
    },
    {
      path: '/faq',
      name: 'faq',
      component: () => import('../views/FaqView.vue'),
      meta: {
        title: 'Perguntas Frequentes (FAQ) | Kurae Solutions',
        description:
          'Tire dúvidas sobre prazos, modelos de contratação, Rede Vitalis, Kura AI e conformidade LGPD.',
      },
    },
    {
      path: '/privacidade',
      name: 'privacy',
      component: () => import('../views/PrivacyView.vue'),
      meta: {
        title: 'Política de Privacidade (LGPD) | Kurae Solutions',
        description:
          'Entenda como a Kurae Solutions trata dados pessoais, cookies essenciais e consentimento de métricas.',
      },
    },
    {
      path: '/termos',
      name: 'terms',
      component: () => import('../views/TermsView.vue'),
      meta: {
        title: 'Termos de Uso | Kurae Solutions',
        description:
          'Condições gerais de uso do portal institucional e dos materiais publicados pela Kurae Solutions.',
      },
    },
    {
      path: '/dashboard',
      name: 'dashboard',
      component: () => import('@/pages/Dashboard.vue'),
      meta: {
        requiresAuth: true,
        title: 'Painel | Kurae Solutions',
        description: 'Área restrita de acompanhamento de projetos da Kurae Solutions.',
        robots: 'noindex, nofollow',
      },
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('@/pages/login.vue'),
      meta: {
        layout: 'auth',
        title: 'Entrar | Kurae Solutions',
        description: 'Acesse sua conta na plataforma Kurae Solutions.',
        robots: 'noindex, nofollow',
      },
    },
    {
      path: '/register',
      name: 'register',
      component: () => import('@/pages/register.vue'),
      meta: {
        layout: 'auth',
        title: 'Criar Conta | Kurae Solutions',
        description: 'Cadastre-se na plataforma Kurae Solutions.',
        robots: 'noindex, nofollow',
      },
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('../views/NotFoundView.vue'),
      meta: {
        title: 'Página não encontrada (404) | Kurae Solutions',
        description: 'O endereço solicitado não foi encontrado no site da Kurae Solutions.',
        robots: 'noindex, nofollow',
      },
    },
  ],
})

router.beforeEach((to) => {
  const authStore = useAuthStore()

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    return {
      name: 'login',
      query: { redirect: to.fullPath },
    }
  }

  if (
    (to.name === 'login' || to.name === 'register') &&
    authStore.isAuthenticated
  ) {
    return { name: 'dashboard' }
  }
})

router.afterEach((to) => {
  if (typeof document === 'undefined') return

  let title = typeof to.meta.title === 'string' ? to.meta.title : DEFAULT_TITLE
  let description =
    typeof to.meta.description === 'string' ? to.meta.description : DEFAULT_DESCRIPTION
  let robots = typeof to.meta.robots === 'string' ? to.meta.robots : 'index, follow'

  if (to.name === 'blog-post' && typeof to.params.slug === 'string') {
    const post = getBlogPostBySlug(to.params.slug)
    if (post) {
      title = `${post.title} | Blog Kurae Solutions`
      description = post.excerpt
    } else {
      title = 'Artigo não encontrado | Blog Kurae Solutions'
      robots = 'noindex, nofollow'
    }
  }

  const isIndexable = !robots.includes('noindex')
  const canonicalPath = to.path === '/' ? '/' : to.path.replace(/\/+$/, '')
  const canonicalUrl = `${SITE_URL}${canonicalPath}`

  document.title = title
  upsertMetaTag('meta[name="description"]', 'name', 'description', description)
  upsertMetaTag('meta[name="robots"]', 'name', 'robots', robots)
  upsertMetaTag('meta[property="og:title"]', 'property', 'og:title', title)
  upsertMetaTag('meta[property="og:description"]', 'property', 'og:description', description)
  upsertMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl)
  upsertMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title)
  upsertMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description)
  upsertCanonical(isIndexable ? canonicalUrl : null)
})

export default router
