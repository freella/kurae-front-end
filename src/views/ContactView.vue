<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import SiteHeader from '@/components/layout/SiteHeader.vue'
import SiteFooter from '@/components/layout/SiteFooter.vue'
import { leadService } from '@/services/lead.service'
import { trackEvent } from '@/utils/analytics'
import { validateLeadForm } from '@/utils/validation'

const SUBJECT_OPTIONS = [
  'Diagnóstico inicial',
  'Kura AI',
  'Rede Vitalis',
  'Produtos Digitais & Integrações',
  'Discovery & Arquitetura de IA',
  'Managed AI Services',
  'Enterprise & Licenciamento',
  'Agendar reunião',
  'Parcerias e outros assuntos',
]

const route = useRoute()

const name = ref('')
const email = ref('')
const phone = ref('')
const subject = ref(resolveInitialSubject())
const message = ref('')
const isSubmitting = ref(false)
const successMessage = ref('')
const errorMessage = ref('')
const errors = ref({ name: '', email: '', message: '' })

function resolveInitialSubject(): string {
  const raw = typeof route.query.assunto === 'string' ? route.query.assunto.trim() : ''
  if (!raw) return SUBJECT_OPTIONS[0] ?? 'Diagnóstico inicial'
  const exact = SUBJECT_OPTIONS.find((opt) => opt.toLowerCase() === raw.toLowerCase())
  if (exact) return exact
  return raw
}

watch(
  () => route.query.assunto,
  () => {
    subject.value = resolveInitialSubject()
  },
)

function selectMeetingSubject() {
  subject.value = 'Agendar reunião'
  const el = document.getElementById('contact-name')
  el?.focus()
}

async function handleSubmit() {
  successMessage.value = ''
  errorMessage.value = ''

  const validation = validateLeadForm(name.value, email.value)
  const messageError =
    message.value.trim().length > 0 && message.value.trim().length < 10
      ? 'Escreva pelo menos 10 caracteres para contextualizar seu pedido.'
      : ''

  errors.value = {
    name: validation.errors.name,
    email: validation.errors.email,
    message: messageError,
  }

  if (!validation.isValid || messageError) {
    return
  }

  try {
    isSubmitting.value = true

    await leadService.create({
      name: name.value.trim(),
      email: email.value.trim(),
    })

    successMessage.value = `Mensagem registrada sobre "${subject.value}". Nossa equipe retornará para ${email.value.trim()} em até 1 dia útil.`
    name.value = ''
    email.value = ''
    phone.value = ''
    message.value = ''
    trackEvent('contact_page_submitted')
  } catch {
    errorMessage.value =
      'Não foi possível enviar sua mensagem agora. Tente novamente ou escreva diretamente para contato@kuraesolutions.com.'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <div class="min-h-screen bg-deep-blue text-ice">
    <SiteHeader />

    <main id="conteudo-principal" class="py-16 sm:py-20">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <!-- Cabeçalho -->
        <header class="mx-auto max-w-3xl text-center">
          <p
            class="inline-flex items-center gap-2 rounded-full border border-cyan-vibrant/30 bg-petrol/50 px-3.5 py-1 font-mono text-xs text-turquoise"
          >
            Atendimento técnico & comercial
          </p>
          <h1 class="mt-4 font-display text-4xl font-bold text-white sm:text-5xl">
            Entre em contato
          </h1>
          <p class="mt-4 font-sans text-base leading-relaxed text-ice/75 sm:text-lg">
            Estamos prontos para ajudar. Preencha o formulário com o contexto do seu
            projeto ou utilize um dos canais abaixo.
          </p>
        </header>

        <!-- Grid principal: Formulário + Canais -->
        <div class="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <!-- Formulário -->
          <section
            class="rounded-3xl border border-navy/60 bg-graphite/85 p-6 sm:p-8 lg:col-span-7"
            aria-labelledby="contact-form-heading"
          >
            <h2
              id="contact-form-heading"
              class="font-display text-2xl font-bold text-white"
            >
              Envie sua mensagem
            </h2>
            <p class="mt-1.5 font-sans text-sm text-ice/70">
              Retornamos em até 1 dia útil com os próximos passos para o diagnóstico.
            </p>

            <form class="mt-6 grid gap-5 font-sans" novalidate @submit.prevent="handleSubmit">
              <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div class="grid gap-2">
                  <label for="contact-name" class="text-sm font-semibold text-ice">
                    Nome completo <span class="text-cyan-vibrant" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-name"
                    v-model="name"
                    name="name"
                    type="text"
                    required
                    autocomplete="name"
                    :aria-invalid="Boolean(errors.name)"
                    :aria-describedby="errors.name ? 'contact-page-name-error' : undefined"
                    :class="[
                      'min-h-12 w-full rounded-xl border bg-deep-blue/90 px-4 text-sm text-ice placeholder:text-ice/45 transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-cyan-neon/40',
                      errors.name
                        ? 'border-error bg-error/10 focus:border-error'
                        : 'border-navy focus:border-cyan-vibrant',
                    ]"
                    placeholder="Seu nome"
                    @input="errors.name = ''"
                  />
                  <span
                    v-if="errors.name"
                    id="contact-page-name-error"
                    role="alert"
                    class="text-xs font-medium text-error"
                  >
                    {{ errors.name }}
                  </span>
                </div>

                <div class="grid gap-2">
                  <label for="contact-email" class="text-sm font-semibold text-ice">
                    E-mail profissional <span class="text-cyan-vibrant" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-email"
                    v-model="email"
                    name="email"
                    type="email"
                    required
                    autocomplete="email"
                    :aria-invalid="Boolean(errors.email)"
                    :aria-describedby="errors.email ? 'contact-page-email-error' : undefined"
                    :class="[
                      'min-h-12 w-full rounded-xl border bg-deep-blue/90 px-4 text-sm text-ice placeholder:text-ice/45 transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-cyan-neon/40',
                      errors.email
                        ? 'border-error bg-error/10 focus:border-error'
                        : 'border-navy focus:border-cyan-vibrant',
                    ]"
                    placeholder="voce@empresa.com"
                    @input="errors.email = ''"
                  />
                  <span
                    v-if="errors.email"
                    id="contact-page-email-error"
                    role="alert"
                    class="text-xs font-medium text-error"
                  >
                    {{ errors.email }}
                  </span>
                </div>
              </div>

              <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div class="grid gap-2">
                  <label for="contact-phone" class="text-sm font-semibold text-ice">
                    Telefone / WhatsApp <span class="text-xs font-normal text-ice/55">(opcional)</span>
                  </label>
                  <input
                    id="contact-phone"
                    v-model="phone"
                    name="tel"
                    type="tel"
                    autocomplete="tel"
                    placeholder="(00) 00000-0000"
                    class="min-h-12 w-full rounded-xl border border-navy bg-deep-blue/90 px-4 text-sm text-ice placeholder:text-ice/45 transition-colors focus:border-cyan-vibrant focus:outline-2 focus:outline-offset-2 focus:outline-cyan-neon/40"
                  />
                </div>

                <div class="grid gap-2">
                  <label for="contact-subject" class="text-sm font-semibold text-ice">
                    Assunto
                  </label>
                  <select
                    id="contact-subject"
                    v-model="subject"
                    name="subject"
                    class="h-12 w-full rounded-xl border border-navy bg-deep-blue/90 px-4 py-0 text-sm leading-normal text-ice transition-colors focus:border-cyan-vibrant focus:outline-2 focus:outline-offset-2 focus:outline-cyan-neon/40"
                  >
                    <option
                      v-if="!SUBJECT_OPTIONS.includes(subject)"
                      :value="subject"
                    >
                      {{ subject }}
                    </option>
                    <option
                      v-for="option in SUBJECT_OPTIONS"
                      :key="option"
                      :value="option"
                    >
                      {{ option }}
                    </option>
                  </select>
                </div>
              </div>

              <div class="grid gap-2">
                <label for="contact-message" class="text-sm font-semibold text-ice">
                  Sua mensagem <span class="text-xs font-normal text-ice/55">(opcional)</span>
                </label>
                <textarea
                  id="contact-message"
                  v-model="message"
                  name="message"
                  rows="4"
                  :aria-invalid="Boolean(errors.message)"
                  :aria-describedby="errors.message ? 'contact-page-message-error' : undefined"
                  placeholder="Conte rapidamente o cenário atual, objetivo ou prazo esperado..."
                  class="w-full rounded-xl border border-navy bg-deep-blue/90 p-4 text-sm text-ice placeholder:text-ice/45 transition-colors focus:border-cyan-vibrant focus:outline-2 focus:outline-offset-2 focus:outline-cyan-neon/40"
                  @input="errors.message = ''"
                />
                <span
                  v-if="errors.message"
                  id="contact-page-message-error"
                  role="alert"
                  class="text-xs font-medium text-error"
                >
                  {{ errors.message }}
                </span>
              </div>

              <button
                type="submit"
                :disabled="isSubmitting"
                class="inline-flex min-h-12 w-full cursor-pointer items-center justify-center rounded-xl bg-cyan-vibrant px-6 text-sm font-semibold text-deep-blue transition-colors hover:bg-cyan-neon disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-neon sm:w-auto sm:justify-self-start"
              >
                {{ isSubmitting ? 'Enviando...' : 'Enviar mensagem' }}
              </button>

              <p
                v-if="successMessage"
                role="status"
                aria-live="polite"
                class="rounded-xl border border-turquoise/40 bg-deep-teal/55 px-4 py-3 text-sm text-turquoise"
              >
                {{ successMessage }}
              </p>
              <p
                v-if="errorMessage"
                role="alert"
                class="rounded-xl border border-error/45 bg-error/15 px-4 py-3 text-sm text-error"
              >
                {{ errorMessage }}
              </p>
            </form>
          </section>

          <!-- Coluna Lateral: Informações + Agendamento + Atalhos -->
          <aside class="flex flex-col gap-6 lg:col-span-5" aria-label="Canais de contato">
            <div class="rounded-3xl border border-navy/60 bg-graphite/85 p-7">
              <h2 class="font-display text-xl font-bold text-white">
                Informações de contato
              </h2>
              <dl class="mt-5 space-y-4 font-sans text-sm">
                <div>
                  <dt class="font-mono text-xs uppercase tracking-wider text-turquoise">
                    E-mail
                  </dt>
                  <dd class="mt-1">
                    <a
                      href="mailto:contato@kuraesolutions.com"
                      class="text-ice underline-offset-4 transition-colors hover:text-cyan-vibrant hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-neon"
                    >
                      contato@kuraesolutions.com
                    </a>
                  </dd>
                </div>

                <div>
                  <dt class="font-mono text-xs uppercase tracking-wider text-turquoise">
                    Horário de atendimento
                  </dt>
                  <dd class="mt-1 text-ice/80">
                    Segunda a sexta, das 9h às 18h (horário de Brasília)
                  </dd>
                </div>

                <div>
                  <dt class="font-mono text-xs uppercase tracking-wider text-turquoise">
                    Atuação
                  </dt>
                  <dd class="mt-1 text-ice/80">
                    Belém (PA) · Projetos remotos em todo o Brasil
                  </dd>
                </div>

                <div>
                  <dt class="font-mono text-xs uppercase tracking-wider text-turquoise">
                    Canais
                  </dt>
                  <dd class="mt-2 flex flex-wrap gap-2">
                    <a
                      href="https://github.com/freella"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="inline-flex min-h-10 items-center rounded-lg border border-white/15 bg-deep-blue px-3.5 text-xs font-medium text-ice/85 transition-colors hover:border-cyan-vibrant hover:text-cyan-vibrant focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-neon"
                    >
                      GitHub
                    </a>
                    <a
                      href="mailto:contato@kuraesolutions.com"
                      class="inline-flex min-h-10 items-center rounded-lg border border-white/15 bg-deep-blue px-3.5 text-xs font-medium text-ice/85 transition-colors hover:border-cyan-vibrant hover:text-cyan-vibrant focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-neon"
                    >
                      Enviar e-mail direto
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <div
              class="rounded-3xl border border-turquoise/30 bg-gradient-to-br from-deep-teal/70 via-petrol/45 to-graphite p-7"
            >
              <h2 class="font-display text-xl font-bold text-white">
                Prefere agendar uma reunião?
              </h2>
              <p class="mt-2 font-sans text-sm leading-relaxed text-ice/80">
                Conversa inicial de 30 minutos com a liderança técnica para entender seu
                fluxo e avaliar o modelo ideal de entrada.
              </p>
              <button
                type="button"
                class="mt-5 inline-flex min-h-11 cursor-pointer items-center justify-center rounded-xl bg-cyan-vibrant px-5 font-sans text-sm font-semibold text-deep-blue transition-colors hover:bg-cyan-neon focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-neon"
                @click="selectMeetingSubject"
              >
                Agendar reunião
              </button>
            </div>

            <div class="rounded-3xl border border-white/10 bg-deep-blue/80 p-6">
              <h2 class="font-display text-lg font-bold text-white">
                Dúvidas frequentes
              </h2>
              <p class="mt-1.5 font-sans text-sm text-ice/75">
                Consulte respostas rápidas sobre LGPD, licenciamento e IA ou teste a Kura AI.
              </p>
              <div class="mt-4 flex flex-wrap gap-3">
                <router-link
                  to="/faq"
                  class="inline-flex min-h-10 items-center justify-center rounded-lg border border-navy bg-graphite px-4 font-sans text-xs font-semibold text-ice transition-colors hover:border-cyan-vibrant hover:text-cyan-vibrant focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-neon"
                >
                  Abrir Perguntas Frequentes
                </router-link>
                <router-link
                  to="/#kura-ai"
                  class="inline-flex min-h-10 items-center justify-center rounded-lg border border-white/15 bg-petrol/50 px-4 font-sans text-xs font-semibold text-turquoise transition-colors hover:border-cyan-vibrant hover:text-cyan-neon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-neon"
                >
                  Perguntar à Kura AI
                </router-link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>

    <SiteFooter />
  </div>
</template>
