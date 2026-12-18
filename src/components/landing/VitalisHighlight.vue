<script setup lang="ts">
import { computed, ref } from 'vue'
import { trackEvent } from '@/utils/analytics'

interface VitalisModule {
  id: string
  tab: string
  status: string
  headline: string
  snippet: string
}

const modules: VitalisModule[] = [
  {
    id: 'triagem',
    tab: 'Triagem Assistida',
    status: 'Prioridade calculada em tempo real',
    headline: 'Classificação automática na recepção',
    snippet:
      'Paciente canino · 6 anos · Sinais respiratórios moderados -> Prioridade Laranja · Encaminhado para Consultório 02.',
  },
  {
    id: 'scribing',
    tab: 'Prontuário por Voz',
    status: 'Transcrição estruturada ativa',
    headline: 'Scribing clínico durante o atendimento',
    snippet:
      '"Paciente felino apresentando emese persistente há 48h, mucosas normocoradas, hidratação preservada..."',
  },
  {
    id: 'painel',
    tab: 'Painel de Chamadas',
    status: 'Sincronizado com recepção e tutores',
    headline: 'Fila transparente para o cidadão',
    snippet:
      'Senha V-042 -> Sala de Triagem 01 · Previsão informada e histórico integrado ao prontuário municipal.',
  },
]

const activeId = ref<string>('triagem')

const activeModule = computed(
  () => modules.find((item) => item.id === activeId.value) ?? modules[0]!,
)

function handleVitalisCta() {
  trackEvent('vitalis_cta_click')
}

function onTabKeydown(event: KeyboardEvent, index: number) {
  if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
  event.preventDefault()
  const delta = event.key === 'ArrowRight' ? 1 : -1
  const nextIndex = (index + delta + modules.length) % modules.length
  const nextModule = modules[nextIndex]
  if (nextModule) {
    activeId.value = nextModule.id
  }
}
</script>

<template>
  <section
    id="vitalis"
    class="border-b border-white/10 bg-gradient-to-b from-dark-blue/45 to-deep-blue py-20 sm:py-24"
    aria-labelledby="vitalis-title"
  >
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="mb-12 text-center">
        <h2
          id="vitalis-title"
          class="font-display text-3xl font-bold text-white sm:text-4xl"
        >
          Conheça a Rede Vitalis
        </h2>
        <p class="mx-auto mt-3 max-w-2xl font-sans text-base text-ice/75">
          Nosso produto de gestão clínica inteligente e interoperabilidade em
          saúde, validado em operação pública real.
        </p>
      </div>

      <div class="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <div class="lg:col-span-7">
          <div
            class="overflow-hidden rounded-2xl border border-sky-electric/30 bg-graphite/95 shadow-2xl"
          >
            <div
              class="flex flex-wrap items-center gap-2 border-b border-white/10 bg-petrol/45 px-4 py-3"
              role="tablist"
              aria-label="Módulos da Rede Vitalis"
            >
              <button
                v-for="(mod, index) in modules"
                :id="`vitalis-tab-${mod.id}`"
                :key="mod.id"
                type="button"
                role="tab"
                :aria-selected="activeId === mod.id"
                :aria-controls="`vitalis-panel-${mod.id}`"
                class="min-h-10 cursor-pointer rounded-lg px-3.5 py-2 font-sans text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-neon"
                :class="
                  activeId === mod.id
                    ? 'bg-cyan-vibrant text-deep-blue'
                    : 'bg-deep-blue/60 text-ice/80 hover:text-cyan-vibrant'
                "
                @click="activeId = mod.id"
                @keydown="onTabKeydown($event, index)"
              >
                {{ mod.tab }}
              </button>
            </div>

            <div
              :id="`vitalis-panel-${activeModule.id}`"
              role="tabpanel"
              :aria-labelledby="`vitalis-tab-${activeModule.id}`"
              class="p-6 sm:p-8"
            >
              <div class="mb-4 flex items-center justify-between gap-4">
                <span class="font-display text-lg font-bold text-white">
                  {{ activeModule.headline }}
                </span>
                <span
                  class="inline-flex items-center gap-2 font-mono text-xs text-turquoise"
                >
                  <span class="h-2 w-2 rounded-full bg-cyan-neon" aria-hidden="true" />
                  Em operação
                </span>
              </div>

              <div
                class="rounded-xl border border-petrol bg-deep-blue/85 p-5"
              >
                <p class="mb-2 font-sans text-xs text-ice/60">
                  {{ activeModule.status }}
                </p>
                <p class="font-mono text-sm leading-relaxed text-turquoise">
                  {{ activeModule.snippet }}
                </p>
              </div>

              <p class="mt-4 font-sans text-xs leading-relaxed text-ice/65">
                Simulação ilustrativa de fluxo operacional; ferramentas de triagem
                apoiam a equipe e não substituem avaliação profissional.
              </p>
            </div>
          </div>
        </div>

        <div class="lg:col-span-5">
          <span
            class="inline-block rounded-md border border-cyan-vibrant/30 bg-petrol/50 px-3 py-1 font-mono text-xs text-cyan-vibrant"
          >
            Piloto em andamento · Belém (PA)
          </span>
          <h3 class="mt-4 font-display text-2xl font-bold leading-snug text-white sm:text-3xl">
            Gestão Clínica Inteligente & Interoperabilidade em Saúde
          </h3>
          <p class="mt-4 font-sans text-base leading-relaxed text-ice/75">
            O Vitalis organiza filas físicas com triagem estruturada, painel de
            chamadas em tempo real e prontuário assistido, permitindo que
            prefeituras e clínicas operem na própria infraestrutura com
            licenciamento transparente.
          </p>

          <div class="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href="#contato"
              class="inline-flex min-h-11 items-center justify-center rounded-xl bg-cyan-vibrant px-6 font-sans text-sm font-semibold text-deep-blue transition-colors hover:bg-cyan-neon focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-neon"
              @click="handleVitalisCta"
            >
              Agendar demonstração do Vitalis
            </a>
            <a
              href="#projetos"
              class="inline-flex min-h-11 items-center justify-center rounded-xl border border-navy bg-graphite px-6 font-sans text-sm font-semibold text-ice transition-colors hover:border-sky-electric hover:text-cyan-vibrant focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-neon"
            >
              Ver outros projetos
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
