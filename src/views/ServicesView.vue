<script setup lang="ts">
import { computed, ref } from 'vue'
import SiteHeader from '@/components/layout/SiteHeader.vue'
import SiteFooter from '@/components/layout/SiteFooter.vue'

type CatalogCategory = 'Todos' | 'IA' | 'Saúde' | 'Gestão' | 'Automação'

interface CatalogItem {
  slug: string
  name: string
  category: Exclude<CatalogCategory, 'Todos'>
  badge: string
  description: string
  highlights: string[]
  subject: string
}

interface AddonModule {
  id: string
  name: string
  detail: string
  phaseHint: string
  selected: boolean
}

interface EngagementModel {
  slug: string
  name: string
  duration: string
  infra: string
  governance: string
  idealFor: string
  scope: string
  highlights: string[]
}

interface Testimonial {
  quote: string
  author: string
  role: string
  context: string
}

const categories: CatalogCategory[] = ['Todos', 'IA', 'Saúde', 'Gestão', 'Automação']
const selectedCategory = ref<CatalogCategory>('Todos')

const catalogItems: CatalogItem[] = [
  {
    slug: 'rede-vitalis',
    name: 'Rede Vitalis',
    category: 'Saúde',
    badge: 'Software licenciável · Case real',
    description:
      'Sistema de fila inteligente, triagem assistida e prontuário digital validado em clínicas veterinárias municipais de Belém (PA).',
    highlights: ['Operação em infra própria', 'Painel em tempo real', 'Adaptável para UBSs'],
    subject: 'Rede Vitalis',
  },
  {
    slug: 'discovery-ia',
    name: 'Discovery & Arquitetura de IA',
    category: 'IA',
    badge: 'Serviço · 2 a 4 semanas',
    description:
      'Mapeamento de gargalos operacionais, avaliação de maturidade de dados, PoC validada e roadmap técnico antes do desenvolvimento.',
    highlights: ['Relatório de arquitetura', 'Prova de conceito', 'Estimativa de fases'],
    subject: 'Discovery & Arquitetura de IA',
  },
  {
    slug: 'agentes-automacao',
    name: 'Agentes Inteligentes & Automação',
    category: 'Automação',
    badge: 'IA aplicada',
    description:
      'Assistentes conectados à base documental do cliente (RAG), triagem automatizada e fluxos corporativos com handoff humano.',
    highlights: ['Citações rastreáveis', 'Controle de acesso', 'Monitoramento de uso'],
    subject: 'Kura AI',
  },
  {
    slug: 'produtos-digitais',
    name: 'Produtos Digitais & Integrações',
    category: 'Automação',
    badge: 'Engenharia sob medida',
    description:
      'Aplicações web em Vue, APIs REST documentadas e integrações com sistemas legados com entrega incremental e CI/CD.',
    highlights: ['Arquitetura API-First', 'Código auditável', 'Deploy contínuo'],
    subject: 'Produtos Digitais & Integrações',
  },
  {
    slug: 'guarani',
    name: 'Guarani',
    category: 'Gestão',
    badge: 'Produto próprio',
    description:
      'Marketplace de crédito de carbono com rastreabilidade, auditoria integrada e monitoramento contínuo de créditos certificados.',
    highlights: ['Auditoria ponta a ponta', 'Rastreabilidade de ativos', 'Escala SaaS'],
    subject: 'Guarani',
  },
  {
    slug: 'projectgov',
    name: 'ProjectGov',
    category: 'Gestão',
    badge: 'Setor público',
    description:
      'Gestão de projetos para órgãos públicos com trilha de auditoria imutável, registro de decisões e exportação para transparência.',
    highlights: ['Trilha imutável', 'Integração PNCP', 'Compatível com LRF'],
    subject: 'ProjectGov',
  },
]

const filteredCatalog = computed(() => {
  if (selectedCategory.value === 'Todos') return catalogItems
  return catalogItems.filter((item) => item.category === selectedCategory.value)
})

const showKuraAiSpotlight = computed(
  () => selectedCategory.value === 'Todos' || selectedCategory.value === 'IA',
)

/* Configurador modular inspirado na referência Pricing do Miro */
const addonModules = ref<AddonModule[]>([
  {
    id: 'kura-ai-rag',
    name: 'Assistente Kura AI (RAG)',
    detail: 'Busca documental com citações e handoff humano',
    phaseHint: 'IA aplicada',
    selected: true,
  },
  {
    id: 'api-integrations',
    name: 'Integrações & API Gateway',
    detail: 'Conexão segura com ERPs, prontuários ou sistemas legados',
    phaseHint: 'Engenharia',
    selected: true,
  },
  {
    id: 'workflow-automation',
    name: 'Automação de Fluxos & Triagem',
    detail: 'Filas inteligentes, notificações e roteamento operacional',
    phaseHint: 'Operação',
    selected: false,
  },
  {
    id: 'analytics-observability',
    name: 'Painel Analítico & Observabilidade',
    detail: 'Métricas de atendimento, uso de IA e custos em tempo real',
    phaseHint: 'Dados',
    selected: false,
  },
  {
    id: 'lgpd-governance',
    name: 'Governança LGPD & Auditoria',
    detail: 'Controle granular de acesso e trilhas imutáveis de registro',
    phaseHint: 'Segurança',
    selected: false,
  },
  {
    id: 'on-prem-deploy',
    name: 'Implantação em Infra Própria',
    detail: 'Licenciamento dedicado para prefeituras e redes corporativas',
    phaseHint: 'Enterprise',
    selected: false,
  },
])

const alwaysIncluded = [
  'Diagnóstico técnico inicial sem custo',
  'Arquitetura API-First e código auditável',
  'Documentação técnica e transferência de conhecimento',
  'Boas práticas de segurança e LGPD desde a origem',
]

const selectedModules = computed(() => addonModules.value.filter((mod) => mod.selected))

const recommendedModelLabel = computed(() => {
  const count = selectedModules.value.length
  const hasOnPrem = selectedModules.value.some((m) => m.id === 'on-prem-deploy')
  if (hasOnPrem) return 'Enterprise & Licenciamento'
  if (count <= 1) return 'Discovery & Diagnóstico (2–4 semanas)'
  if (count <= 3) return 'Build & Deploy (Squad Dedicado)'
  return 'Build & Deploy + Managed AI Services'
})

const customScopeContactLink = computed(() => {
  const names = selectedModules.value.map((m) => m.name).join(', ')
  const subject = names ? `Escopo modular: ${names}` : 'Diagnóstico inicial'
  return `/contato?assunto=${encodeURIComponent(subject)}`
})

function toggleModule(id: string) {
  const target = addonModules.value.find((m) => m.id === id)
  if (target) {
    target.selected = !target.selected
  }
}

const models: EngagementModel[] = [
  {
    slug: 'discovery',
    name: 'Discovery & Diagnóstico',
    duration: '2 a 4 semanas',
    infra: 'Ambiente de PoC / Sandbox',
    governance: 'Mapeamento LGPD inicial',
    idealFor: 'Empresas validando oportunidades de IA ou automação antes de investir em escala.',
    scope: 'Mapeamento de processos, avaliação de maturidade de dados, prova de conceito e roadmap técnico.',
    highlights: ['Relatório de arquitetura', 'Protótipo / PoC validada', 'Estimativa de fases'],
  },
  {
    slug: 'build',
    name: 'Build & Deploy (Squad Dedicado)',
    duration: '3 a 6 meses',
    infra: 'Nuvem gerenciada ou cliente',
    governance: 'Controle de acesso + CI/CD',
    idealFor: 'Operações prontas para construir produtos digitais, APIs e integrações sob medida.',
    scope: 'Desenvolvimento contínuo com entrega incremental, CI/CD, documentação e transferência de conhecimento.',
    highlights: ['Entregas semanais', 'Código auditável', 'Documentação técnica'],
  },
  {
    slug: 'managed',
    name: 'Managed AI Services',
    duration: 'Contínuo',
    infra: 'Produção monitorada',
    governance: 'Observabilidade + revisão RAG',
    idealFor: 'Empresas com agentes e sistemas de IA em produção que exigem evolução constante.',
    scope: 'Monitoramento de qualidade, ajustes de prompts/RAG, observabilidade de custos e suporte técnico.',
    highlights: ['Monitoramento de uso', 'Refino contínuo de base', 'Evolução assistida'],
  },
  {
    slug: 'enterprise',
    name: 'Enterprise & Licenciamento',
    duration: 'Sob proposta',
    infra: 'Infraestrutura própria (On-Prem / VPC)',
    governance: 'Governança integral LGPD + auditoria',
    idealFor: 'Prefeituras, redes de saúde e corporações que operam em infraestrutura própria.',
    scope: 'Implantação dedicada (como a plataforma Vitalis), controle de acesso e governança LGPD.',
    highlights: ['Operação em infra própria', 'Governança de dados', 'Customizações dedicadas'],
  },
]

const testimonials: Testimonial[] = [
  {
    quote:
      'A equipe acompanhou a rotina real da clínica antes de desenhar as telas. A triagem e a organização da fila deram previsibilidade para quem atende e para o cidadão.',
    author: 'Coordenação Operacional',
    role: 'Piloto Rede Vitalis',
    context: 'Clínicas veterinárias municipais · Belém (PA)',
  },
  {
    quote:
      'Ter arquitetura desacoplada e trilha de auditoria clara facilita a prestação de contas e evita depender de planilhas soltas entre setores.',
    author: 'Gestão de Projetos Públicos',
    role: 'Validação conceitual ProjectGov',
    context: 'Setor público & transparência',
  },
  {
    quote:
      'O foco em conectar a IA apenas a documentos aprovados com citação da fonte trouxe segurança para discutir automação em fluxos sensíveis.',
    author: 'Liderança de Operações',
    role: 'Diagnóstico Kura AI',
    context: 'Atendimento e suporte corporativo',
  },
]
</script>

<template>
  <div class="min-h-screen bg-deep-blue text-ice">
    <SiteHeader />

    <main id="conteudo-principal">
      <!-- Cabeçalho -->
      <section class="border-b border-white/10 bg-dark-blue/40 py-16 sm:py-20">
        <div class="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p
            class="inline-flex items-center gap-2 rounded-full border border-cyan-vibrant/30 bg-petrol/50 px-3.5 py-1 font-mono text-xs text-turquoise"
          >
            Soluções que nascem do cuidado
          </p>
          <h1 class="mt-4 font-display text-4xl font-bold text-white sm:text-5xl">
            Nossos Produtos & Serviços
          </h1>
          <p class="mt-4 font-sans text-base leading-relaxed text-ice/80 sm:text-lg">
            Vitrine detalhada dos sistemas, módulos de inteligência artificial e
            formatos de contratação da Kurae Solutions.
          </p>
        </div>
      </section>

      <!-- Vitrine com Filtros + Destaque Kura AI -->
      <section class="border-b border-white/10 py-16 sm:py-20" aria-labelledby="catalog-heading">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2
                id="catalog-heading"
                class="font-display text-3xl font-bold text-white sm:text-4xl"
              >
                Vitrine de Soluções
              </h2>
              <p class="mt-2 font-sans text-sm text-ice/75 sm:text-base">
                Filtre por frente de atuação e acesse o contato já com o assunto selecionado.
              </p>
            </div>

            <div
              class="flex flex-wrap gap-2"
              role="group"
              aria-label="Filtrar produtos e serviços por categoria"
            >
              <button
                v-for="cat in categories"
                :key="cat"
                type="button"
                :aria-pressed="selectedCategory === cat"
                class="min-h-10 cursor-pointer rounded-lg px-3.5 py-2 font-sans text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-neon"
                :class="
                  selectedCategory === cat
                    ? 'bg-cyan-vibrant text-deep-blue'
                    : 'border border-navy/60 bg-graphite text-ice/80 hover:border-cyan-vibrant/60 hover:text-cyan-vibrant'
                "
                @click="selectedCategory = cat"
              >
                {{ cat }}
              </button>
            </div>
          </div>

          <!-- Destaque Kura AI -->
          <article
            v-if="showKuraAiSpotlight"
            class="mt-10 grid grid-cols-1 gap-8 rounded-3xl border border-cyan-vibrant/35 bg-gradient-to-br from-petrol/60 via-deep-blue to-graphite p-7 sm:p-10 lg:grid-cols-12"
          >
            <div class="flex flex-col justify-between lg:col-span-7">
              <div>
                <span
                  class="inline-flex rounded-md border border-cyan-vibrant/40 bg-deep-teal/70 px-2.5 py-1 font-mono text-xs font-semibold text-turquoise"
                >
                  Destaque · IA
                </span>
                <h3 class="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
                  Kura AI
                </h3>
                <p class="mt-3 font-sans text-base leading-relaxed text-ice/80">
                  Assistente de inteligência artificial para automação de processos,
                  busca sobre base documental aprovada (RAG) e suporte inteligente.
                  Ideal para clínicas, órgãos públicos e empresas com operações críticas.
                </p>
              </div>

              <div class="mt-6 flex flex-wrap gap-3">
                <router-link
                  to="/contato?assunto=Kura%20AI"
                  class="inline-flex min-h-11 items-center justify-center rounded-xl bg-cyan-vibrant px-6 font-sans text-sm font-semibold text-deep-blue transition-colors hover:bg-cyan-neon focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-neon"
                >
                  Solicitar demonstração
                </router-link>
                <router-link
                  to="/#kura-ai"
                  class="inline-flex min-h-11 items-center justify-center rounded-xl border border-white/20 bg-deep-blue/70 px-5 font-sans text-sm font-semibold text-ice transition-colors hover:border-cyan-vibrant hover:text-cyan-vibrant focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-neon"
                >
                  Testar simulação na Home
                </router-link>
              </div>
            </div>

            <div
              class="flex flex-col justify-center rounded-2xl border border-white/10 bg-deep-blue/80 p-6 lg:col-span-5"
            >
              <p class="font-mono text-xs uppercase tracking-wider text-turquoise">
                Pilares da Kura AI
              </p>
              <ul class="mt-4 space-y-3 list-none p-0 m-0 font-sans text-sm text-ice/85">
                <li class="flex items-start gap-2.5">
                  <span class="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-cyan-vibrant" aria-hidden="true" />
                  Respostas ancoradas em documentos internos com citações rastreáveis
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-cyan-vibrant" aria-hidden="true" />
                  Handoff humano automático para casos sensíveis ou fora do escopo
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-cyan-vibrant" aria-hidden="true" />
                  Controle de acesso por perfil e conformidade LGPD desde a arquitetura
                </li>
              </ul>
            </div>
          </article>

          <!-- Grid Bento de Produtos e Serviços -->
          <div class="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <article
              v-for="item in filteredCatalog"
              :key="item.slug"
              class="flex flex-col justify-between rounded-2xl border border-navy/60 bg-graphite/85 p-7 transition-colors hover:border-cyan-vibrant/60"
            >
              <div>
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <span
                    class="rounded-md border border-cyan-vibrant/30 bg-petrol/50 px-2.5 py-1 font-mono text-xs text-turquoise"
                  >
                    {{ item.category }}
                  </span>
                  <span class="font-mono text-[11px] text-ice/55">
                    {{ item.badge }}
                  </span>
                </div>

                <h3 class="mt-4 font-display text-xl font-bold text-white">
                  {{ item.name }}
                </h3>
                <p class="mt-2.5 font-sans text-sm leading-relaxed text-ice/75">
                  {{ item.description }}
                </p>

                <ul class="mt-5 space-y-2 border-t border-white/10 pt-4 list-none p-0">
                  <li
                    v-for="hl in item.highlights"
                    :key="hl"
                    class="flex items-center gap-2 font-sans text-xs text-ice/85"
                  >
                    <span class="h-1.5 w-1.5 shrink-0 rounded-full bg-turquoise" aria-hidden="true" />
                    {{ hl }}
                  </li>
                </ul>
              </div>

              <div class="mt-6 pt-2">
                <router-link
                  :to="`/contato?assunto=${encodeURIComponent(item.subject)}`"
                  class="inline-flex min-h-10 items-center gap-1.5 font-sans text-xs font-semibold text-cyan-vibrant transition-colors hover:text-cyan-neon focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-neon"
                >
                  Falar sobre {{ item.name }}
                  <span aria-hidden="true">→</span>
                </router-link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <!-- Configurador Modular (inspirado na referência Pricing do Miro) -->
      <section
        class="border-b border-white/10 bg-dark-blue/35 py-20"
        aria-labelledby="modular-builder-heading"
      >
        <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div class="mx-auto max-w-2xl text-center">
            <span
              class="inline-flex rounded-full border border-cyan-vibrant/30 bg-petrol/50 px-3.5 py-1 font-mono text-xs text-turquoise"
            >
              Monte sua solução
            </span>
            <h2
              id="modular-builder-heading"
              class="mt-4 font-display text-3xl font-bold text-white sm:text-4xl"
            >
              Contrate apenas os módulos que sua operação precisa
            </h2>
            <p class="mt-3 font-sans text-sm leading-relaxed text-ice/75 sm:text-base">
              Ative os blocos desejados abaixo para montar uma estimativa de formato e
              enviar o escopo pré-preenchido para a nossa equipe.
            </p>
          </div>

          <div class="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <!-- Coluna Esquerda: Módulos com Switch -->
            <div
              class="rounded-3xl border border-navy/60 bg-graphite/90 p-6 sm:p-8 lg:col-span-7"
            >
              <h3 class="font-display text-lg font-bold text-white">
                Módulos disponíveis
              </h3>
              <p class="mt-1 font-sans text-xs text-ice/65">
                Ative ou desative os módulos para atualizar o resumo em tempo real.
              </p>

              <ul class="mt-6 space-y-3 list-none p-0 m-0">
                <li
                  v-for="mod in addonModules"
                  :key="mod.id"
                  class="flex items-center justify-between gap-4 rounded-2xl border p-4 transition-colors"
                  :class="
                    mod.selected
                      ? 'border-cyan-vibrant/55 bg-petrol/35'
                      : 'border-white/10 bg-deep-blue/65'
                  "
                >
                  <div class="min-w-0">
                    <div class="flex flex-wrap items-center gap-2">
                      <span class="font-sans text-sm font-semibold text-white">
                        {{ mod.name }}
                      </span>
                      <span class="font-mono text-[11px] text-turquoise">
                        {{ mod.phaseHint }}
                      </span>
                    </div>
                    <p class="mt-0.5 font-sans text-xs text-ice/70">
                      {{ mod.detail }}
                    </p>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    :aria-checked="mod.selected"
                    :aria-label="`Alternar módulo ${mod.name}`"
                    class="relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-neon"
                    :class="
                      mod.selected
                        ? 'border-cyan-vibrant bg-cyan-vibrant'
                        : 'border-white/20 bg-graphite'
                    "
                    @click="toggleModule(mod.id)"
                  >
                    <span
                      class="inline-block h-5 w-5 rounded-full transition-transform"
                      :class="
                        mod.selected
                          ? 'translate-x-6 bg-deep-blue'
                          : 'translate-x-1 bg-ice/70'
                      "
                    />
                  </button>
                </li>
              </ul>
            </div>

            <!-- Coluna Direita: Resumo do Escopo -->
            <div
              class="flex flex-col justify-between rounded-3xl border border-sky-electric/35 bg-deep-blue/90 p-6 sm:p-8 lg:col-span-5"
            >
              <div>
                <h3 class="font-display text-lg font-bold text-white">
                  Resumo do seu escopo
                </h3>
                <p class="mt-1 font-sans text-xs text-ice/65" role="status" aria-live="polite">
                  {{ selectedModules.length }}
                  {{ selectedModules.length === 1 ? 'módulo selecionado' : 'módulos selecionados' }}
                </p>

                <div class="mt-5 rounded-2xl border border-white/10 bg-graphite/80 p-5">
                  <p class="font-mono text-[11px] uppercase tracking-wider text-turquoise">
                    Formato recomendado
                  </p>
                  <p class="mt-1.5 font-display text-xl font-bold text-white">
                    {{ recommendedModelLabel }}
                  </p>
                  <p class="mt-1 font-sans text-xs text-ice/65">
                    Proposta final dimensionada após diagnóstico técnico gratuito.
                  </p>
                </div>

                <router-link
                  :to="customScopeContactLink"
                  class="mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-cyan-vibrant px-5 font-sans text-sm font-semibold text-deep-blue transition-colors hover:bg-cyan-neon focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-neon"
                >
                  Solicitar proposta com este escopo
                  <span aria-hidden="true">↗</span>
                </router-link>

                <div class="mt-7 border-t border-white/10 pt-6">
                  <p class="font-display text-sm font-bold text-white">
                    Sempre incluído
                  </p>
                  <ul class="mt-3 space-y-2.5 list-none p-0 m-0 font-sans text-xs text-ice/80">
                    <li
                      v-for="inc in alwaysIncluded"
                      :key="inc"
                      class="flex items-start gap-2.5"
                    >
                      <span
                        class="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-cyan-vibrant/20 font-mono text-[10px] text-cyan-vibrant"
                        aria-hidden="true"
                      >
                        ✓
                      </span>
                      {{ inc }}
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Modelos de Contratação + Tabela Comparativa -->
      <section
        class="border-b border-white/10 bg-graphite/35 py-20"
        aria-labelledby="models-heading"
      >
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="mx-auto mb-12 max-w-2xl text-center">
            <h2
              id="models-heading"
              class="font-display text-3xl font-bold text-white sm:text-4xl"
            >
              Compare nossos modelos de contratação
            </h2>
            <p class="mt-3 font-sans text-sm text-ice/75 sm:text-base">
              Escopo e prazos indicativos para cada estágio de maturidade do projeto.
            </p>
          </div>

          <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
            <article
              v-for="model in models"
              :key="model.slug"
              class="flex flex-col justify-between rounded-2xl border border-navy/60 bg-deep-blue/85 p-7"
            >
              <div>
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <h3 class="font-display text-xl font-bold text-white">
                    {{ model.name }}
                  </h3>
                  <span
                    class="rounded-md border border-cyan-vibrant/30 bg-petrol/50 px-2.5 py-1 font-mono text-xs text-turquoise"
                  >
                    {{ model.duration }}
                  </span>
                </div>

                <p class="mt-3 font-sans text-sm leading-relaxed text-ice/80">
                  {{ model.scope }}
                </p>
                <p class="mt-3 font-sans text-xs leading-relaxed text-ice/65">
                  <strong class="text-ice/90">Ideal para:</strong>
                  {{ model.idealFor }}
                </p>
              </div>

              <div class="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                <ul class="flex flex-wrap gap-2 list-none p-0 m-0">
                  <li
                    v-for="item in model.highlights"
                    :key="item"
                    class="rounded border border-white/10 bg-graphite px-2.5 py-1 font-sans text-xs text-ice/80"
                  >
                    {{ item }}
                  </li>
                </ul>
                <router-link
                  :to="`/contato?assunto=${encodeURIComponent(model.name)}`"
                  class="font-sans text-xs font-semibold text-cyan-vibrant hover:text-cyan-neon focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-neon"
                >
                  Escolher →
                </router-link>
              </div>
            </article>
          </div>

          <!-- Tabela comparativa acessível -->
          <div class="mt-12 overflow-x-auto rounded-2xl border border-navy/60 bg-deep-blue/90">
            <table class="w-full min-w-[640px] border-collapse text-left font-sans text-sm">
              <caption class="sr-only">
                Comparativo entre os modelos de contratação da Kurae Solutions
              </caption>
              <thead>
                <tr class="border-b border-white/10 bg-graphite/90 text-xs uppercase tracking-wider text-turquoise">
                  <th scope="col" class="px-5 py-4 font-mono">Modelo</th>
                  <th scope="col" class="px-5 py-4 font-mono">Duração</th>
                  <th scope="col" class="px-5 py-4 font-mono">Infraestrutura</th>
                  <th scope="col" class="px-5 py-4 font-mono">Governança</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-white/10">
                <tr v-for="model in models" :key="`row-${model.slug}`" class="hover:bg-petrol/20">
                  <th scope="row" class="px-5 py-4 font-semibold text-white">
                    {{ model.name }}
                  </th>
                  <td class="px-5 py-4 text-ice/80">{{ model.duration }}</td>
                  <td class="px-5 py-4 text-ice/80">{{ model.infra }}</td>
                  <td class="px-5 py-4 text-ice/80">{{ model.governance }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- O que nossos clientes e parceiros destacam -->
      <section class="py-20" aria-labelledby="testimonials-heading">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="mx-auto mb-12 max-w-2xl text-center">
            <h2
              id="testimonials-heading"
              class="font-display text-3xl font-bold text-white sm:text-4xl"
            >
              O que destacam no nosso trabalho
            </h2>
            <p class="mt-3 font-sans text-sm text-ice/75 sm:text-base">
              Percepções colhidas em pilotos reais, validações técnicas e diagnósticos.
            </p>
          </div>

          <div class="grid grid-cols-1 gap-6 md:grid-cols-3">
            <figure
              v-for="item in testimonials"
              :key="item.role"
              class="flex flex-col justify-between rounded-2xl border border-navy/60 bg-graphite/85 p-7"
            >
              <blockquote class="font-sans text-sm leading-relaxed text-ice/85">
                "{{ item.quote }}"
              </blockquote>
              <figcaption class="mt-6 border-t border-white/10 pt-4">
                <p class="font-display text-sm font-bold text-white">{{ item.author }}</p>
                <p class="font-sans text-xs text-turquoise">{{ item.role }}</p>
                <p class="mt-0.5 font-sans text-xs text-ice/60">{{ item.context }}</p>
              </figcaption>
            </figure>
          </div>

          <div class="mt-12 text-center">
            <router-link
              to="/contato?assunto=Solicitar%20demonstra%C3%A7%C3%A3o"
              class="inline-flex min-h-12 items-center justify-center rounded-xl bg-cyan-vibrant px-7 font-sans text-sm font-semibold text-deep-blue transition-colors hover:bg-cyan-neon focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-neon"
            >
              Solicitar demonstração
            </router-link>
          </div>
        </div>
      </section>
    </main>

    <SiteFooter />
  </div>
</template>
