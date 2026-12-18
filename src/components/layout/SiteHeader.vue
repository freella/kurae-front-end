<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import kuraeLogoMarkWordmark from '@/assets/brand/logo-v03-white.svg'
import { useKuraAiChat } from '@/composables/useKuraAiChat'

const route = useRoute()
const { openWidget } = useKuraAiChat()
const headerRef = ref<HTMLElement | null>(null)
const menuButtonRef = ref<HTMLButtonElement | null>(null)
const mobileMenuOpen = ref(false)

const navItems = [
  { label: 'Kura AI', to: '/#kura-ai', matchPath: '/#kura-ai' },
  { label: 'Quem Somos', to: '/sobre', matchPath: '/sobre' },
  { label: 'Serviços', to: '/servicos', matchPath: '/servicos' },
  { label: 'Blog', to: '/blog', matchPath: '/blog' },
  { label: 'FAQ', to: '/faq', matchPath: '/faq' },
]

function isItemActive(matchPath: string): boolean {
  if (!route) return false
  if (matchPath.startsWith('/#')) {
    return route.path === '/' && route.hash === matchPath.slice(1)
  }
  return route.path === matchPath || route.path.startsWith(`${matchPath}/`)
}

function closeMobileMenu() {
  mobileMenuOpen.value = false
}

function handleMobileNavClick(
  to: string,
  event: MouseEvent,
  navigate: (e?: MouseEvent) => Promise<void | unknown>,
) {
  closeMobileMenu()
  if (to === '/#kura-ai' && typeof window !== 'undefined' && window.innerWidth < 768) {
    event.preventDefault()
    openWidget()
    return
  }
  void navigate(event)
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && mobileMenuOpen.value) {
    closeMobileMenu()
    menuButtonRef.value?.focus()
  }
}

function onDocumentClick(event: MouseEvent) {
  if (!mobileMenuOpen.value) return
  const target = event.target as Node | null
  if (headerRef.value && target && !headerRef.value.contains(target)) {
    closeMobileMenu()
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
  document.addEventListener('click', onDocumentClick)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
  document.removeEventListener('click', onDocumentClick)
})
</script>

<template>
  <header
    ref="headerRef"
    class="landing-header sticky top-0 z-40 border-b border-white/10 bg-deep-blue/85 backdrop-blur-md"
  >
    <a
      href="#conteudo-principal"
      class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-cyan-vibrant focus:px-4 focus:py-2.5 focus:font-sans focus:text-sm focus:font-semibold focus:text-deep-blue focus:outline-2 focus:outline-offset-2 focus:outline-cyan-neon"
    >
      Pular para o conteúdo principal
    </a>
    <div
      class="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8"
    >
      <router-link
        to="/"
        class="flex shrink-0 items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-neon"
        aria-label="Kurae Solutions — Ir para o início"
      >
        <img
          :src="kuraeLogoMarkWordmark"
          alt="Kurae Solutions"
          class="h-9 w-auto sm:h-10"
          width="104"
          height="40"
        />
      </router-link>

      <nav
        aria-label="Navegação principal"
        class="hidden items-center gap-7 font-sans text-sm font-medium lg:flex"
      >
        <router-link
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          :aria-current="isItemActive(item.matchPath) ? 'page' : undefined"
          class="transition-colors focus-visible:rounded-sm focus-visible:text-cyan-vibrant focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-neon"
          :class="
            isItemActive(item.matchPath)
              ? 'font-semibold text-cyan-vibrant'
              : 'text-ice/80 hover:text-cyan-vibrant'
          "
        >
          {{ item.label }}
        </router-link>
      </nav>

      <div class="hidden items-center gap-3 lg:flex">
        <router-link
          to="/contato"
          class="inline-flex min-h-10 items-center justify-center rounded-lg bg-cyan-vibrant px-4 py-2 font-sans text-sm font-semibold text-deep-blue transition-colors hover:bg-cyan-neon focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-neon"
        >
          Entrar em contato
        </router-link>
      </div>

      <button
        ref="menuButtonRef"
        type="button"
        class="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-graphite/80 text-ice transition-colors hover:border-cyan-vibrant/60 hover:text-cyan-vibrant focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-neon lg:hidden"
        :aria-expanded="mobileMenuOpen"
        aria-controls="mobile-nav"
        aria-label="Abrir ou fechar menu de navegação"
        @click="mobileMenuOpen = !mobileMenuOpen"
      >
        <svg
          v-if="!mobileMenuOpen"
          class="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.75"
          aria-hidden="true"
        >
          <path stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16" />
        </svg>
        <svg
          v-else
          class="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.75"
          aria-hidden="true"
        >
          <path stroke-linecap="round" d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </div>

    <nav
      v-if="mobileMenuOpen"
      id="mobile-nav"
      aria-label="Navegação mobile"
      class="border-t border-white/10 bg-deep-blue/95 px-4 pt-3 pb-5 lg:hidden"
    >
      <ul class="m-0 flex list-none flex-col gap-1 p-0">
        <li v-for="item in navItems" :key="item.to">
          <router-link
            v-slot="{ href, navigate }"
            :to="item.to"
            custom
          >
            <a
              :href="href"
              :aria-current="isItemActive(item.matchPath) ? 'page' : undefined"
              class="block rounded-lg px-3 py-2.5 font-sans text-base font-medium transition-colors hover:bg-petrol/40 hover:text-cyan-vibrant"
              :class="
                isItemActive(item.matchPath)
                  ? 'bg-petrol/35 text-cyan-vibrant'
                  : 'text-ice/85'
              "
              @click="handleMobileNavClick(item.to, $event, navigate)"
            >
              {{ item.label }}
            </a>
          </router-link>
        </li>
      </ul>
      <router-link
        to="/contato"
        class="mt-3 flex min-h-11 w-full items-center justify-center rounded-lg bg-cyan-vibrant px-4 font-sans text-sm font-semibold text-deep-blue transition-colors hover:bg-cyan-neon"
        @click="closeMobileMenu"
      >
        Entrar em contato
      </router-link>
    </nav>
  </header>
</template>
