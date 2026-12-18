<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import SiteHeader from '@/components/layout/SiteHeader.vue'
import SiteFooter from '@/components/layout/SiteFooter.vue'
import kuraeSymbolSvg from '@/assets/brand/logo-v01-primary.svg'

const route = useRoute()
const router = useRouter()

const attemptedPath = computed(() => {
  if (!route?.path || route.path === '/') return ''
  return route.path
})

const quickLinks = [
  { label: 'Nossos serviços', to: '/servicos' },
  { label: 'Quem somos', to: '/sobre' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Fale conosco', to: '/contato' },
]

function goBack() {
  const hasInternalHistory =
    typeof window !== 'undefined' && Boolean(window.history.state?.back)
  if (hasInternalHistory && router) {
    router.back()
    return
  }
  void router?.push('/')
}
</script>

<template>
  <div class="flex min-h-screen flex-col bg-deep-blue text-ice">
    <SiteHeader />

    <main
      id="conteudo-principal"
      class="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
    >
      <div
        class="pointer-events-none absolute top-1/2 left-1/2 h-[380px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style="background: var(--kura-gradient-glow)"
        aria-hidden="true"
      />

      <section
        class="relative z-10 mx-auto max-w-xl rounded-2xl border border-sky-electric/30 bg-graphite/90 p-8 text-center shadow-[0_24px_64px_rgba(1,22,86,0.5)] backdrop-blur-sm sm:p-12"
        aria-labelledby="not-found-title"
      >
        <div
          class="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-vibrant/35 bg-petrol/45"
        >
          <img
            :src="kuraeSymbolSvg"
            alt=""
            aria-hidden="true"
            class="h-8 w-8 object-contain"
            width="32"
            height="32"
          />
        </div>

        <p class="font-mono text-xs font-semibold tracking-widest text-cyan-vibrant uppercase">
          Erro 404
        </p>

        <h1
          id="not-found-title"
          class="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
        >
          Página não encontrada
        </h1>

        <p class="mt-4 font-sans text-base leading-relaxed text-ice/75">
          O endereço que você tentou acessar não existe, foi movido ou está temporariamente
          indisponível.
        </p>

        <p
          v-if="attemptedPath"
          class="mt-3 inline-block max-w-full truncate rounded-lg border border-white/10 bg-deep-blue/80 px-3 py-1.5 font-mono text-xs text-ice/70"
        >
          {{ attemptedPath }}
        </p>

        <div class="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <router-link
            to="/"
            class="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-cyan-vibrant px-6 font-sans text-sm font-semibold text-deep-blue transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-cyan-neon focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-neon sm:w-auto"
          >
            Voltar para o início
          </router-link>
          <button
            type="button"
            class="inline-flex min-h-12 w-full cursor-pointer items-center justify-center rounded-xl border border-navy bg-deep-blue/80 px-6 font-sans text-sm font-semibold text-ice transition-colors hover:border-sky-electric hover:text-cyan-vibrant focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-neon sm:w-auto"
            @click="goBack"
          >
            Página anterior
          </button>
        </div>

        <nav
          aria-label="Atalhos úteis"
          class="mt-8 border-t border-white/10 pt-6"
        >
          <ul class="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <li v-for="item in quickLinks" :key="item.to">
              <router-link
                :to="item.to"
                class="inline-flex min-h-11 items-center font-sans text-xs font-medium text-ice/75 transition-colors hover:text-cyan-vibrant focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-neon"
              >
                {{ item.label }}
              </router-link>
            </li>
          </ul>
        </nav>
      </section>
    </main>

    <SiteFooter />
  </div>
</template>
