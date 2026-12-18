<script setup lang="ts">
import { ref } from 'vue'
import { leadService } from '@/services/lead.service'
import { trackEvent } from '@/utils/analytics'
import { validateLeadForm } from '@/utils/validation'

const name = ref('')
const email = ref('')
const topic = ref('Diagnóstico de IA e automação')
const isSubmitting = ref(false)
const successMessage = ref('')
const errorMessage = ref('')
const errors = ref({ name: '', email: '' })

const topicOptions = [
  'Diagnóstico de IA e automação',
  'Demonstração da Rede Vitalis',
  'Produto digital ou integração sob medida',
  'Outro assunto',
]

async function handleSubmit() {
  successMessage.value = ''
  errorMessage.value = ''

  const validation = validateLeadForm(name.value, email.value)
  errors.value = validation.errors

  if (!validation.isValid) {
    return
  }

  try {
    isSubmitting.value = true

    await leadService.create({
      name: name.value,
      email: email.value,
      topic: topic.value,
    })

    successMessage.value =
      'Mensagem recebida! Nossa equipe técnica responderá no seu e-mail em breve.'
    name.value = ''
    email.value = ''
    topic.value = topicOptions[0]!
    trackEvent('contact_form_submitted')
  } catch {
    errorMessage.value =
      'Não foi possível enviar agora. Tente novamente ou escreva diretamente para contato@kurae.com.'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <section
    id="contato"
    class="border-b border-white/10 bg-deep-blue py-20 sm:py-24"
    aria-labelledby="contact-title"
  >
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div
        class="grid grid-cols-1 items-center gap-10 rounded-3xl border border-turquoise/25 bg-gradient-to-br from-deep-teal/70 via-petrol/45 to-graphite p-7 sm:p-10 lg:grid-cols-12 lg:p-12"
      >
        <div class="lg:col-span-6">
          <h2
            id="contact-title"
            class="font-display text-3xl font-bold text-white sm:text-4xl"
          >
            Fale conosco
          </h2>
          <p class="mt-4 font-sans text-base leading-relaxed text-ice/80">
            Solicite um diagnóstico técnico ou converse com a nossa equipe para
            avaliar a arquitetura ideal para o seu cenário.
          </p>

          <div class="mt-7 flex flex-wrap items-center gap-3">
            <router-link
              to="/faq"
              class="inline-flex min-h-11 items-center justify-center rounded-xl border border-white/20 bg-deep-blue/70 px-5 font-sans text-sm font-medium text-ice transition-colors hover:border-cyan-vibrant hover:text-cyan-vibrant focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-neon"
            >
              Ver perguntas frequentes
            </router-link>
            <a
              href="mailto:contato@kurae.com"
              class="inline-flex min-h-11 items-center justify-center rounded-xl px-3 font-sans text-sm font-medium text-turquoise underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-neon"
            >
              contato@kurae.com
            </a>
          </div>
        </div>

        <div class="lg:col-span-6">
          <form
            novalidate
            class="grid gap-4 rounded-2xl border border-white/10 bg-deep-blue/80 p-6 text-left font-sans"
            @submit.prevent="handleSubmit"
          >
            <div class="grid gap-2">
              <label for="name" class="text-sm font-semibold text-ice">Nome</label>
              <input
                id="name"
                v-model="name"
                name="name"
                type="text"
                autocomplete="name"
                :aria-invalid="Boolean(errors.name)"
                :aria-describedby="errors.name ? 'contact-name-error' : undefined"
                :class="[
                  'min-h-12 w-full rounded-[10px] border bg-graphite/90 px-3.5 text-base text-ice placeholder:text-ice/45 transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-cyan-neon/40',
                  errors.name
                    ? 'border-error bg-error/10 focus:border-error'
                    : 'border-navy focus:border-cyan-vibrant',
                ]"
                placeholder="Seu nome"
                @input="errors.name = ''"
              />
              <span
                v-if="errors.name"
                id="contact-name-error"
                role="alert"
                class="text-xs font-medium text-error"
              >
                {{ errors.name }}
              </span>
            </div>

            <div class="grid gap-2">
              <label for="email" class="text-sm font-semibold text-ice">Email</label>
              <input
                id="email"
                v-model="email"
                name="email"
                type="email"
                autocomplete="email"
                :aria-invalid="Boolean(errors.email)"
                :aria-describedby="errors.email ? 'contact-email-error' : undefined"
                :class="[
                  'min-h-12 w-full rounded-[10px] border bg-graphite/90 px-3.5 text-base text-ice placeholder:text-ice/45 transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-cyan-neon/40',
                  errors.email
                    ? 'border-error bg-error/10 focus:border-error'
                    : 'border-navy focus:border-cyan-vibrant',
                ]"
                placeholder="seuemail@exemplo.com"
                @input="errors.email = ''"
              />
              <span
                v-if="errors.email"
                id="contact-email-error"
                role="alert"
                class="text-xs font-medium text-error"
              >
                {{ errors.email }}
              </span>
            </div>

            <div class="grid gap-2">
              <label for="contact-topic" class="text-sm font-semibold text-ice">
                Assunto
              </label>
              <select
                id="contact-topic"
                v-model="topic"
                name="topic"
                class="min-h-12 w-full rounded-[10px] border border-navy bg-graphite/90 px-3.5 text-base text-ice transition-colors focus:border-cyan-vibrant focus:outline-2 focus:outline-offset-2 focus:outline-cyan-neon/40 sm:text-sm"
              >
                <option v-for="option in topicOptions" :key="option" :value="option">
                  {{ option }}
                </option>
              </select>
            </div>

            <button
              type="submit"
              class="mt-2 inline-flex min-h-12 w-full cursor-pointer items-center justify-center rounded-[10px] bg-cyan-vibrant px-5 font-semibold text-deep-blue shadow-lg shadow-cyan-vibrant/20 transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-cyan-neon focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-neon disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
              :disabled="isSubmitting"
            >
              {{ isSubmitting ? 'Enviando...' : 'Solicitar diagnóstico' }}
            </button>

            <p class="text-xs leading-relaxed text-ice/60">
              Seus dados são usados apenas para retorno deste contato, conforme
              nossa
              <router-link
                to="/privacidade"
                class="text-cyan-vibrant underline-offset-4 hover:underline"
              >
                Política de Privacidade
              </router-link>
              .
            </p>

            <p
              v-if="successMessage"
              role="status"
              aria-live="polite"
              class="mt-1 font-sans text-sm font-medium text-turquoise"
            >
              {{ successMessage }}
            </p>

            <p
              v-if="errorMessage"
              role="alert"
              class="mt-1 font-sans text-sm font-medium text-error"
            >
              {{ errorMessage }}
            </p>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>
