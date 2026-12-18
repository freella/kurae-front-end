<script setup lang="ts">
import { ref } from 'vue'
import kuraeLogoFull from '@/assets/brand/logo-v04-black.svg'

interface PillarCard {
  title: string
  description: string
}

interface TeamMember {
  name: string
  role: string
  description: string
}

const showTeam = ref(false)

const leftPillars: PillarCard[] = [
  {
    title: 'Cura + Cuidado',
    description:
      'Nosso nome nasce da união entre resolver a dor raiz e cuidar de quem opera o sistema todos os dias.',
  },
  {
    title: 'Problema antes do código',
    description:
      'Escutamos a rotina da equipe antes de propor arquitetura, IA ou automação.',
  },
  {
    title: 'Operações críticas',
    description:
      'Experiência prática em ambientes de saúde, gestão pública e fluxos de alta exigência.',
  },
]

const rightPillars: PillarCard[] = [
  {
    title: 'Arquitetura desacoplada',
    description:
      'Frontend e backend independentes, APIs documentadas e código preparado para evoluir.',
  },
  {
    title: 'IA com governança',
    description:
      'Modelos conectados a dados reais com rastreabilidade, controle de acesso e revisão humana.',
  },
  {
    title: 'Evolução contínua',
    description:
      'Acompanhamos métricas em produção para sustentar eficiência após o lançamento.',
  },
]

const proofHighlights = [
  {
    label: 'Arquitetura',
    value: 'API-First',
    detail: 'Desacoplamento real entre interface, serviços e IA',
  },
  {
    label: 'Privacidade',
    value: 'LGPD by design',
    detail: 'Minimização de dados e governança desde a origem',
  },
  {
    label: 'Piloto em campo',
    value: 'Belém (PA)',
    detail: 'Rede Vitalis validada em clínicas municipais',
  },
  {
    label: 'Time multidisciplinar',
    value: '7 especialistas',
    detail: 'Engenharia, IA, automação, segurança, UX e produto',
  },
]

const team: TeamMember[] = [
  {
    name: 'Carlos Lemos',
    role: 'Tecnologia, Arquitetura & Liderança Técnica',
    description:
      'Arquitetura de aplicações, desenvolvimento Full Stack, IA e automação.',
  },
  {
    name: 'Bernardo Santos',
    role: 'Desenvolvimento Full Stack, Automação & Segurança',
    description:
      'Desenvolvimento web e mobile, automação e segurança da informação.',
  },
  {
    name: 'Pedro Vinícius',
    role: 'Dados, IA & Desenvolvimento',
    description:
      'Desenvolvimento Full Stack, análise de dados e Machine Learning.',
  },
  {
    name: 'Cauê Tamiarana',
    role: 'Desenvolvimento Full Stack & Integrações',
    description: 'Aplicações web, APIs, dashboards e integração de sistemas.',
  },
  {
    name: 'João Gabriel Rodrigues',
    role: 'Desenvolvimento Web/front-end & IA',
    description: 'Desenvolvimento web, infraestrutura de TI, IA e redes.',
  },
  {
    name: 'Paulo Vitor Rodrigues',
    role: 'Design, UX & Marketing',
    description: 'Web Design, design de interfaces, UX e Growth Marketing.',
  },
  {
    name: 'Yasmin Rodrigues',
    role: 'Product Manager, Produto & Negócios',
    description:
      'Identificação de problemas, validação de ideias, estratégia e produto.',
  },
]
</script>

<template>
  <section
    id="sobre"
    class="border-b border-white/10 bg-graphite/35 py-20 sm:py-24"
    aria-labelledby="about-title"
  >
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="mx-auto mb-14 max-w-2xl text-center">
        <h2
          id="about-title"
          class="font-display text-3xl font-bold text-white sm:text-4xl"
        >
          Quem somos
        </h2>
        <p class="mt-3 font-sans text-base leading-relaxed text-ice/75">
          Uma software house dedicada a transformar processos complexos em
          experiências digitais simples, humanas e auditáveis.
        </p>
      </div>

      <div class="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        <div class="flex flex-col justify-between gap-5 lg:col-span-4">
          <article
            v-for="item in leftPillars"
            :key="item.title"
            class="flex-1 rounded-2xl border border-navy/55 bg-deep-blue/85 p-6"
          >
            <h3 class="font-display text-lg font-bold text-white">
              {{ item.title }}
            </h3>
            <p class="mt-2 font-sans text-sm leading-relaxed text-ice/75">
              {{ item.description }}
            </p>
          </article>
        </div>

        <div
          class="flex flex-col items-center justify-between rounded-2xl border border-sky-electric/35 bg-gradient-to-b from-petrol/75 to-deep-blue p-8 text-center lg:col-span-4"
        >
          <img
            :src="kuraeLogoFull"
            alt="Kurae Solutions"
            class="my-2 h-24 w-auto sm:h-28"
            width="240"
            height="103"
            loading="lazy"
          />

          <blockquote
            class="my-6 font-sans text-base leading-relaxed text-ice/90"
          >
            “A verdadeira inovação não começa com algoritmos. Começa com a
            atenção às necessidades humanas.”
          </blockquote>

          <span class="font-mono text-xs text-turquoise">
            Kurae Solutions · Manifesto
          </span>
        </div>

        <div class="flex flex-col justify-between gap-5 lg:col-span-4">
          <article
            v-for="item in rightPillars"
            :key="item.title"
            class="flex-1 rounded-2xl border border-navy/55 bg-deep-blue/85 p-6"
          >
            <h3 class="font-display text-lg font-bold text-white">
              {{ item.title }}
            </h3>
            <p class="mt-2 font-sans text-sm leading-relaxed text-ice/75">
              {{ item.description }}
            </p>
          </article>
        </div>
      </div>

      <div class="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="item in proofHighlights"
          :key="item.label"
          class="rounded-xl border border-white/10 bg-deep-blue/70 px-5 py-4"
        >
          <p class="font-sans text-xs text-ice/60">{{ item.label }}</p>
          <p class="mt-1 font-display text-lg font-bold text-cyan-vibrant">
            {{ item.value }}
          </p>
          <p class="mt-1 font-sans text-xs leading-relaxed text-ice/75">
            {{ item.detail }}
          </p>
        </div>
      </div>

      <div class="mt-10 text-center">
        <button
          type="button"
          class="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border border-navy bg-deep-blue px-4 py-2 font-sans text-sm font-medium text-ice transition-colors hover:border-cyan-vibrant/70 hover:text-cyan-vibrant focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-neon"
          :aria-expanded="showTeam"
          aria-controls="kurae-team-grid"
          @click="showTeam = !showTeam"
        >
          {{
            showTeam
              ? 'Ocultar equipe multidisciplinar'
              : 'Conhecer a equipe (7 especialistas)'
          }}
        </button>
      </div>

      <div
        v-if="showTeam"
        id="kurae-team-grid"
        class="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      >
        <div
          v-for="member in team"
          :key="member.name"
          class="rounded-2xl border border-navy/50 bg-deep-blue/90 p-5"
        >
          <div
            class="mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-sky-electric/40 bg-petrol/70 font-display text-base font-bold text-cyan-vibrant"
          >
            {{ member.name.charAt(0) }}
          </div>
          <h3 class="font-display text-base font-bold text-white">
            {{ member.name }}
          </h3>
          <p class="mt-1 font-sans text-xs font-medium text-sky-electric">
            {{ member.role }}
          </p>
          <p class="mt-2 font-sans text-xs leading-relaxed text-ice/75">
            {{ member.description }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
