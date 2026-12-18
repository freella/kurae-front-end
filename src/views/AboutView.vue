<script setup lang="ts">
import SiteHeader from '@/components/layout/SiteHeader.vue'
import LandingAbout from '@/components/landing/LandingAbout.vue'
import ApproachSteps from '@/components/landing/ApproachSteps.vue'
import TechStack from '@/components/landing/TechStack.vue'
import SiteFooter from '@/components/layout/SiteFooter.vue'

const missionVisionValues = [
  {
    label: 'Missão',
    body: 'Transformar processos complexos em soluções simples e inteligentes, utilizando tecnologia e IA para gerar eficiência e experiências mais humanas.',
  },
  {
    label: 'Visão',
    body: 'Ser referência em soluções tecnológicas inteligentes voltadas para a área da saúde e operações críticas, transformando como pessoas e instituições se conectam.',
  },
  {
    label: 'Valores',
    items: [
      'Cuidado com as pessoas',
      'Inovação com propósito',
      'Praticidade',
      'Ética e confiança',
      'Evolução contínua',
    ],
  },
]

const milestones = [
  {
    period: 'Origem',
    title: 'Cura + Cuidado como princípio',
    description:
      'A Kurae nasce unindo engenharia rigorosa com escuta ativa das equipes que operam sistemas críticos no dia a dia.',
  },
  {
    period: '2025',
    title: 'Arquitetura modular e setor público',
    description:
      'Estruturação da base API-First e concepção de plataformas voltadas à rastreabilidade e transparência, como o ProjectGov.',
  },
  {
    period: '2026',
    title: 'Rede Vitalis em campo & Kura AI',
    description:
      'Piloto da Rede Vitalis em clínicas veterinárias municipais de Belém (PA), avanço da plataforma Guarani e consolidação da Kura AI com RAG e governança.',
  },
]

const ecosystemHighlights = [
  { name: 'Rede Vitalis', context: 'Piloto em clínicas municipais · Belém (PA)' },
  { name: 'Kura AI', context: 'Agentes corporativos com RAG e governança' },
  { name: 'Guarani', context: 'Marketplace auditável de crédito de carbono' },
  { name: 'ProjectGov', context: 'Gestão e transparência para órgãos públicos' },
]
</script>

<template>
  <div class="min-h-screen bg-deep-blue text-ice">
    <SiteHeader />

    <main id="conteudo-principal">
      <!-- Hero institucional -->
      <section class="border-b border-white/10 bg-dark-blue/40 py-16 sm:py-20">
        <div class="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p
            class="inline-flex items-center gap-2 rounded-full border border-cyan-vibrant/30 bg-petrol/50 px-3.5 py-1 font-mono text-xs text-turquoise"
          >
            Quem Somos
          </p>
          <h1 class="mt-4 font-display text-4xl font-bold text-white sm:text-5xl">
            Sobre a Kurae Solutions
          </h1>
          <p class="mt-4 font-sans text-base leading-relaxed text-ice/80 sm:text-lg">
            Kurae nasce da união entre cura e cuidado. Acreditamos que a verdadeira
            inovação não começa com algoritmos — começa com atenção às necessidades
            humanas.
          </p>
        </div>
      </section>

      <!-- Missão, Visão e Valores -->
      <section
        class="border-b border-white/10 py-16 sm:py-20"
        aria-labelledby="mvv-heading"
      >
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="mx-auto mb-12 max-w-2xl text-center">
            <h2
              id="mvv-heading"
              class="font-display text-3xl font-bold text-white sm:text-4xl"
            >
              Missão, Visão e Valores
            </h2>
            <p class="mt-3 font-sans text-sm text-ice/75 sm:text-base">
              Os princípios que orientam nossas decisões de produto, arquitetura e atendimento.
            </p>
          </div>

          <div class="grid grid-cols-1 gap-6 md:grid-cols-3">
            <article
              v-for="card in missionVisionValues"
              :key="card.label"
              class="flex flex-col rounded-2xl border border-navy/60 bg-graphite/85 p-7"
            >
              <span class="font-mono text-xs uppercase tracking-wider text-turquoise">
                {{ card.label }}
              </span>
              <p
                v-if="card.body"
                class="mt-3 font-sans text-sm leading-relaxed text-ice/85"
              >
                {{ card.body }}
              </p>
              <ul
                v-if="card.items"
                class="mt-3 space-y-2 list-none p-0 m-0 font-sans text-sm text-ice/85"
              >
                <li
                  v-for="val in card.items"
                  :key="val"
                  class="flex items-center gap-2.5"
                >
                  <span class="h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-vibrant" aria-hidden="true" />
                  {{ val }}
                </li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <!-- Nossa História / Timeline -->
      <section
        class="border-b border-white/10 bg-dark-blue/30 py-16 sm:py-20"
        aria-labelledby="timeline-heading"
      >
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="mx-auto mb-12 max-w-2xl text-center">
            <h2
              id="timeline-heading"
              class="font-display text-3xl font-bold text-white sm:text-4xl"
            >
              Nossa história
            </h2>
            <p class="mt-3 font-sans text-sm text-ice/75 sm:text-base">
              Evoluímos de projetos sob medida para soluções próprias e licenciáveis com
              foco em impacto mensurável.
            </p>
          </div>

          <ol class="grid grid-cols-1 gap-6 list-none p-0 m-0 md:grid-cols-3">
            <li
              v-for="step in milestones"
              :key="step.period"
              class="rounded-2xl border border-navy/60 bg-deep-blue/85 p-7"
            >
              <span
                class="inline-flex rounded-md border border-cyan-vibrant/30 bg-petrol/50 px-2.5 py-1 font-mono text-xs text-turquoise"
              >
                {{ step.period }}
              </span>
              <h3 class="mt-4 font-display text-xl font-bold text-white">
                {{ step.title }}
              </h3>
              <p class="mt-2.5 font-sans text-sm leading-relaxed text-ice/75">
                {{ step.description }}
              </p>
            </li>
          </ol>
        </div>
      </section>

      <!-- Pilares, Provas e Time -->
      <LandingAbout />
      <ApproachSteps />
      <TechStack />

      <!-- Ecossistema & Parceiros + CTA Final -->
      <section class="py-16 sm:py-20" aria-labelledby="partners-heading">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="mx-auto mb-10 max-w-2xl text-center">
            <h2
              id="partners-heading"
              class="font-display text-2xl font-bold text-white sm:text-3xl"
            >
              Iniciativas & Ecossistema Kurae
            </h2>
            <p class="mt-2 font-sans text-sm text-ice/70">
              Frentes ativas em saúde, setor público, sustentabilidade e IA aplicada.
            </p>
          </div>

          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div
              v-for="item in ecosystemHighlights"
              :key="item.name"
              class="rounded-2xl border border-white/10 bg-graphite/75 p-5 text-center"
            >
              <p class="font-display text-lg font-bold text-white">{{ item.name }}</p>
              <p class="mt-1 font-sans text-xs text-ice/70">{{ item.context }}</p>
            </div>
          </div>

          <!-- CTA final inspirado na barra inferior de Quem Somos no Miro -->
          <div
            class="mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl border border-turquoise/30 bg-gradient-to-br from-deep-teal/65 via-petrol/45 to-graphite p-7 sm:flex-row sm:items-center sm:p-10"
          >
            <div>
              <h2 class="font-display text-2xl font-bold text-white sm:text-3xl">
                Quer fazer parte dessa história?
              </h2>
              <p class="mt-2 font-sans text-sm text-ice/80 sm:text-base">
                Entre em contato para discutir um projeto, parceria ou licenciamento.
              </p>
            </div>
            <router-link
              to="/contato?assunto=Parcerias%20e%20outros%20assuntos"
              class="inline-flex min-h-12 shrink-0 items-center justify-center rounded-xl bg-cyan-vibrant px-7 font-sans text-sm font-semibold text-deep-blue transition-colors hover:bg-cyan-neon focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-neon"
            >
              Fale conosco
            </router-link>
          </div>
        </div>
      </section>
    </main>

    <SiteFooter />
  </div>
</template>
