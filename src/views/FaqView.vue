<script setup lang="ts">
import { computed, ref } from 'vue'
import SiteHeader from '@/components/layout/SiteHeader.vue'
import SiteFooter from '@/components/layout/SiteFooter.vue'

interface FaqItem {
  id: string
  category: 'Geral' | 'Tecnologia & IA' | 'Comercial' | 'Privacidade'
  question: string
  answer: string
}

const faqs: FaqItem[] = [
  {
    id: 'kurae-foco',
    category: 'Geral',
    question: 'A Kurae desenvolve apenas sistemas para a área da saúde?',
    answer:
      'Não. Embora tenhamos forte atuação em saúde com a Rede Vitalis, desenvolvemos produtos digitais, integrações e soluções de IA para setor público (ProjectGov), mercado ambiental (Guarani) e operações corporativas críticas.',
  },
  {
    id: 'kura-ai-dados',
    category: 'Tecnologia & IA',
    question: 'Como a Kura AI evita respostas inventadas ou fora do contexto?',
    answer:
      'Trabalhamos com busca sobre base documental aprovada (RAG), citações navegáveis para a origem da informação e regras rígidas de saída para não inventar preços, prazos ou diagnósticos.',
  },
  {
    id: 'vitalis-infra',
    category: 'Tecnologia & IA',
    question: 'A Rede Vitalis pode rodar na infraestrutura do cliente ou prefeitura?',
    answer:
      'Sim. O Vitalis foi desenhado como software licenciável para que órgãos públicos e clínicas possam operar em sua própria infraestrutura, mantendo controle integral dos dados.',
  },
  {
    id: 'modelos-contratacao',
    category: 'Comercial',
    question: 'Como funciona o processo antes de fechar o desenvolvimento?',
    answer:
      'Começamos com um diagnóstico inicial para entender o fluxo real da equipe e os gargalos. Quando necessário, recomendamos uma fase curta de Discovery (2 a 4 semanas) antes de dimensionar o squad ou escopo completo.',
  },
  {
    id: 'lgpd-dados',
    category: 'Privacidade',
    question: 'Como os dados enviados nos formulários e métricas são tratados?',
    answer:
      'Coletamos apenas os dados mínimos necessários para retorno de contato. Métricas de navegação só são ativadas mediante consentimento explícito no banner LGPD.',
  },
]

const search = ref('')
const selectedCategory = ref<string>('Todas')
const openId = ref<string | null>(faqs[0]?.id ?? null)

const categories = ['Todas', 'Geral', 'Tecnologia & IA', 'Comercial', 'Privacidade']

const filteredFaqs = computed(() => {
  const query = search.value.trim().toLowerCase()
  return faqs.filter((item) => {
    const matchesCategory =
      selectedCategory.value === 'Todas' || item.category === selectedCategory.value
    const matchesQuery =
      !query ||
      item.question.toLowerCase().includes(query) ||
      item.answer.toLowerCase().includes(query)
    return matchesCategory && matchesQuery
  })
})

function toggleFaq(id: string) {
  openId.value = openId.value === id ? null : id
}
</script>

<template>
  <div class="min-h-screen bg-deep-blue text-ice">
    <SiteHeader />

    <main id="conteudo-principal" class="py-16 sm:py-20">
      <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <header class="mb-10 text-center">
          <h1 class="font-display text-4xl font-bold text-white sm:text-5xl">
            Perguntas Frequentes
          </h1>
          <p class="mt-3 font-sans text-base text-ice/75">
            Respostas diretas sobre nossos serviços, arquitetura de IA,
            licenciamento e privacidade.
          </p>
        </header>

        <div class="mb-8 space-y-4">
          <div>
            <label for="faq-search" class="sr-only">Buscar perguntas</label>
            <input
              id="faq-search"
              v-model="search"
              type="search"
              placeholder="Buscar por palavra-chave (ex: Vitalis, LGPD, IA, diagnóstico)..."
              class="min-h-12 w-full rounded-xl border border-navy bg-graphite px-4 font-sans text-sm text-ice placeholder:text-ice/45 focus:border-cyan-vibrant focus:outline-2 focus:outline-offset-2 focus:outline-cyan-neon/40"
            />
          </div>

          <div class="flex flex-wrap gap-2">
            <button
              v-for="cat in categories"
              :key="cat"
              type="button"
              class="cursor-pointer rounded-lg px-3.5 py-2 font-sans text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-neon"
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

        <div v-if="filteredFaqs.length" class="space-y-3">
          <article
            v-for="item in filteredFaqs"
            :key="item.id"
            class="overflow-hidden rounded-2xl border border-navy/60 bg-graphite/85"
          >
            <button
              type="button"
              class="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-neon"
              :aria-expanded="openId === item.id"
              @click="toggleFaq(item.id)"
            >
              <div>
                <span class="font-mono text-xs text-turquoise">
                  {{ item.category }}
                </span>
                <h2 class="mt-1 font-display text-lg font-bold text-white">
                  {{ item.question }}
                </h2>
              </div>
              <span
                class="shrink-0 font-mono text-xl text-cyan-vibrant"
                aria-hidden="true"
              >
                {{ openId === item.id ? '−' : '+' }}
              </span>
            </button>

            <div
              v-if="openId === item.id"
              class="border-t border-white/10 px-6 py-4 font-sans text-sm leading-relaxed text-ice/80"
            >
              {{ item.answer }}
            </div>
          </article>
        </div>

        <div
          v-else
          class="rounded-2xl border border-white/10 bg-graphite/60 p-8 text-center"
        >
          <p class="font-sans text-sm text-ice/75">
            Nenhuma pergunta corresponde a "{{ search }}". Você pode perguntar
            diretamente para a Kura AI ou falar com nossa equipe.
          </p>
        </div>

        <div
          class="mt-12 flex flex-col items-center justify-between gap-4 rounded-2xl border border-sky-electric/30 bg-petrol/40 p-6 sm:flex-row"
        >
          <div>
            <h2 class="font-display text-lg font-bold text-white">
              Não encontrou o que procurava?
            </h2>
            <p class="mt-1 font-sans text-sm text-ice/75">
              Converse com a Kura AI ou envie sua dúvida diretamente.
            </p>
          </div>
          <div class="flex flex-wrap gap-3">
            <router-link
              to="/#kura-ai"
              class="inline-flex min-h-10 items-center justify-center rounded-lg bg-cyan-vibrant px-4 font-sans text-xs font-semibold text-deep-blue transition-colors hover:bg-cyan-neon"
            >
              Perguntar à Kura AI
            </router-link>
            <router-link
              to="/contato?assunto=D%C3%BAvidas%20FAQ"
              class="inline-flex min-h-10 items-center justify-center rounded-lg border border-navy bg-deep-blue px-4 font-sans text-xs font-semibold text-ice transition-colors hover:border-cyan-vibrant hover:text-cyan-vibrant"
            >
              Falar com a equipe
            </router-link>
          </div>
        </div>
      </div>
    </main>

    <SiteFooter />
  </div>
</template>
