<script setup lang="ts">
import { useKuraAiChat } from '@/composables/useKuraAiChat'
import { trackEvent } from '@/utils/analytics'

const { openWidget } = useKuraAiChat()

function handleHeroPrimaryClick(event: MouseEvent) {
  trackEvent('hero_kura_ai_click')
  if (typeof window !== 'undefined' && window.innerWidth < 768) {
    event.preventDefault()
    openWidget()
  }
}

const pillars = [
  {
    label: 'Em campo · Belém (PA)',
    title: 'Rede Vitalis em piloto',
    detail: 'Triagem assistida e gestão de filas operando em clínicas veterinárias municipais.',
  },
  {
    label: 'Arquitetura',
    title: 'Sistemas sob medida',
    detail: 'APIs desacopladas, governança de dados e conformidade LGPD desde a origem.',
  },
  {
    label: 'IA Aplicada',
    title: 'Agentes Inteligentes',
    detail: 'Modelos conectados à base do negócio com citações rastreáveis e revisão humana.',
  },
]
</script>

<template>
  <section
    id="inicio"
    class="relative overflow-hidden border-b border-white/10 bg-gradient-to-b from-dark-blue/65 via-deep-blue to-deep-blue pt-16 pb-20 sm:pt-24 sm:pb-24"
  >
    <div
      class="pointer-events-none absolute top-0 left-1/2 h-[420px] w-[680px] -translate-x-1/2 -translate-y-1/3 rounded-full blur-3xl"
      style="background: var(--kura-gradient-glow)"
      aria-hidden="true"
    />

    <div class="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
      <p
        class="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-vibrant/30 bg-petrol/55 px-4 py-1.5 font-sans text-sm font-medium text-turquoise"
      >
        Soluções que nascem do cuidado
      </p>

      <h1
        class="mx-auto mb-6 max-w-4xl font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl"
      >
        Analisamos o Problema Antes de Desenvolver a Solução.
      </h1>

      <p
        class="mx-auto mb-9 max-w-2xl font-sans text-base leading-relaxed text-ice/80 sm:text-lg"
      >
        A Kurae Solutions desenvolve produtos digitais, integrações e agentes de
        inteligência artificial para simplificar operações complexas na saúde,
        no setor público e em ambientes corporativos críticos.
      </p>

      <div class="flex flex-col items-center justify-center gap-4 sm:flex-row">
        <a
          href="#kura-ai"
          class="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-cyan-vibrant px-7 font-sans text-base font-semibold text-deep-blue shadow-[0_0_24px_rgba(22,222,253,0.22)] transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-cyan-neon focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-neon sm:w-auto"
          @click="handleHeroPrimaryClick"
        >
          Conversar com a Kura AI
        </a>
        <a
          href="#servicos"
          class="inline-flex min-h-12 w-full items-center justify-center rounded-xl border border-navy bg-graphite/90 px-7 font-sans text-base font-semibold text-ice transition-[transform,border-color,background-color] hover:-translate-y-0.5 hover:border-sky-electric hover:bg-petrol/55 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-neon sm:w-auto"
        >
          Conhecer nossos serviços
        </a>
      </div>

      <div
        class="mt-14 grid grid-cols-1 divide-y divide-white/10 rounded-2xl border border-white/12 bg-graphite/70 text-left backdrop-blur-sm md:grid-cols-3 md:divide-x md:divide-y-0"
      >
        <div
          v-for="pillar in pillars"
          :key="pillar.label"
          class="p-6"
        >
          <span class="font-mono text-xs font-medium text-cyan-vibrant">
            {{ pillar.label }}
          </span>
          <h2 class="mt-1.5 font-display text-lg font-bold text-white">
            {{ pillar.title }}
          </h2>
          <p class="mt-1.5 font-sans text-sm leading-relaxed text-ice/75">
            {{ pillar.detail }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
