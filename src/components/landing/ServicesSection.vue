<script setup lang="ts">
interface ServiceItem {
  title: string
  description: string
  deliverables: string[]
  iconPath: string
}

const services: ServiceItem[] = [
  {
    title: 'Discovery & Arquitetura de IA',
    description:
      'Mapeamos gargalos operacionais, avaliamos dados disponíveis e desenhamos a arquitetura técnica antes do desenvolvimento.',
    deliverables: [
      'Diagnóstico de processos',
      'Prova de conceito inicial (PoC)',
      'Roadmap técnico por fases',
    ],
    iconPath: 'M21 21l-5.2-5.2M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15z',
  },
  {
    title: 'Produtos Digitais & Integrações',
    description:
      'Construímos aplicações web, APIs e plataformas modulares preparadas para escalar com segurança e código auditável.',
    deliverables: [
      'Interfaces web e APIs integradas',
      'Conexão com sistemas legados',
      'Deploy contínuo e documentação',
    ],
    iconPath: 'M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14',
  },
  {
    title: 'Agentes Inteligentes & Automação',
    description:
      'Assistentes conversacionais, triagem assistida e automação de fluxos corporativos com governança e transferência para atendimento humano.',
    deliverables: [
      'Busca em documentos próprios (RAG)',
      'Triagem e atendimento assistido',
      'Monitoramento contínuo de uso',
    ],
    iconPath: 'M12 3v3m0 12v3M4.9 4.9l2.1 2.1m10 10l2.1 2.1M3 12h3m12 0h3M4.9 19.1L7 17m10-10l2.1-2.1',
  },
]
</script>

<template>
  <section
    id="servicos"
    class="border-b border-white/10 bg-deep-blue py-20 sm:py-24"
    aria-labelledby="services-title"
  >
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="mx-auto mb-14 max-w-2xl text-center">
        <h2
          id="services-title"
          class="font-display text-3xl font-bold text-white sm:text-4xl"
        >
          Nossos Serviços
        </h2>
        <p class="mt-3 font-sans text-base leading-relaxed text-ice/75">
          Do diagnóstico inicial à operação assistida por IA, estruturamos
          entregas conforme a maturidade do seu negócio.
        </p>
      </div>

      <div class="grid grid-cols-1 gap-6 md:grid-cols-3">
        <article
          v-for="service in services"
          :key="service.title"
          class="flex flex-col justify-between rounded-2xl border border-navy/60 bg-graphite/85 p-7"
        >
          <div>
            <div
              class="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-sky-electric/35 bg-petrol/65 text-cyan-vibrant"
            >
              <svg
                class="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path :d="service.iconPath" />
              </svg>
            </div>
            <h3 class="font-display text-xl font-bold text-white">
              {{ service.title }}
            </h3>
            <p class="mt-3 font-sans text-sm leading-relaxed text-ice/75">
              {{ service.description }}
            </p>
          </div>

          <div class="mt-6 border-t border-white/10 pt-5">
            <ul class="m-0 space-y-2 list-none p-0">
              <li
                v-for="item in service.deliverables"
                :key="item"
                class="flex items-center gap-2 font-sans text-xs font-medium text-ice/85"
              >
                <span class="h-1.5 w-1.5 shrink-0 rounded-full bg-turquoise" aria-hidden="true" />
                {{ item }}
              </li>
            </ul>

            <router-link
              to="/servicos"
              class="mt-5 inline-flex items-center font-sans text-xs font-semibold text-cyan-vibrant underline-offset-4 hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-neon"
            >
              Ver modelo de contratação
            </router-link>
          </div>
        </article>
      </div>

      <div class="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <router-link
          to="/servicos"
          class="inline-flex min-h-12 items-center justify-center rounded-xl bg-cyan-vibrant px-7 font-sans text-sm font-semibold text-deep-blue transition-colors hover:bg-cyan-neon focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-neon"
        >
          Conhecer Serviços e Modelos
        </router-link>
        <a
          href="#contato"
          class="inline-flex min-h-12 items-center justify-center rounded-xl border border-navy bg-graphite px-6 font-sans text-sm font-semibold text-ice transition-colors hover:border-sky-electric hover:text-cyan-vibrant focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-neon"
        >
          Solicitar diagnóstico
        </a>
      </div>
    </div>
  </section>
</template>
