<script setup lang="ts">
import { ref } from 'vue'
import kuraeLogoFull from '@/assets/brand/logo-v04-black.svg'
import { useKuraAiChat } from '@/composables/useKuraAiChat'

const { openWidget } = useKuraAiChat()
const newsletterEmail = ref('')
const newsletterFeedback = ref('')
const newsletterError = ref('')

const footerColumns = [
  {
    title: 'Soluções',
    links: [
      { label: 'Kura AI', to: '/#kura-ai' },
      { label: 'Nossos Serviços', to: '/servicos' },
      { label: 'Rede Vitalis', to: '/#vitalis' },
      { label: 'Portfólio', to: '/#projetos' },
    ],
  },
  {
    title: 'Recursos & Empresa',
    links: [
      { label: 'Quem Somos', to: '/sobre' },
      { label: 'Blog', to: '/blog' },
      { label: 'Perguntas Frequentes', to: '/faq' },
      { label: 'Tecnologias', to: '/#tecnologias' },
    ],
  },
  {
    title: 'Legal & Contato',
    links: [
      { label: 'Privacidade (LGPD)', to: '/privacidade' },
      { label: 'Termos de Uso', to: '/termos' },
      { label: 'Fale Conosco', to: '/contato' },
    ],
  },
]

function handleFooterLinkClick(
  to: string,
  event: MouseEvent,
  navigate: (e?: MouseEvent) => Promise<void | unknown>,
) {
  if (to === '/#kura-ai' && typeof window !== 'undefined' && window.innerWidth < 768) {
    event.preventDefault()
    openWidget()
    return
  }
  void navigate(event)
}

function subscribeNewsletter() {
  newsletterFeedback.value = ''
  newsletterError.value = ''

  const value = newsletterEmail.value.trim()
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if (!value || !emailRegex.test(value)) {
    newsletterError.value = 'Informe um e-mail válido (ex: nome@empresa.com).'
    return
  }

  newsletterFeedback.value =
    'E-mail registrado para as próximas novidades e notas técnicas da Kurae.'
  newsletterEmail.value = ''
}
</script>

<template>
  <footer class="bg-dark-blue/50 pt-14 pb-10 text-ice">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div
          class="flex flex-col justify-between rounded-2xl border border-white/10 bg-deep-blue/80 p-7 lg:col-span-4"
        >
          <div>
            <img
              :src="kuraeLogoFull"
              alt="Kurae Solutions"
              class="h-11 w-auto"
              width="103"
              height="44"
              loading="lazy"
            />
            <p class="mt-4 font-sans text-sm leading-relaxed text-ice/75">
              Soluções que nascem do cuidado — engenharia de software e IA
              aplicada com clareza técnica.
            </p>
          </div>

          <div class="mt-6 flex items-center gap-3">
            <a
              href="mailto:contato@kurae.com"
              class="inline-flex min-h-10 items-center justify-center rounded-lg border border-white/15 bg-graphite px-3.5 font-sans text-xs font-medium text-ice/85 transition-colors hover:border-cyan-vibrant hover:text-cyan-vibrant focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-neon"
            >
              contato@kurae.com
            </a>
          </div>
        </div>

        <div
          class="flex flex-col justify-between gap-8 rounded-2xl border border-white/10 bg-deep-blue/80 p-7 lg:col-span-8"
        >
          <div class="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div v-for="col in footerColumns" :key="col.title">
              <h3 class="font-display text-sm font-bold text-white">
                {{ col.title }}
              </h3>
              <ul class="m-0 mt-3 list-none space-y-2.5 p-0">
                <li v-for="link in col.links" :key="link.label">
                  <router-link
                    v-if="link.to === '/#kura-ai'"
                    v-slot="{ href, navigate }"
                    :to="link.to"
                    custom
                  >
                    <a
                      :href="href"
                      class="inline-block py-0.5 font-sans text-sm text-ice/75 transition-colors hover:text-cyan-vibrant focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-neon"
                      @click="handleFooterLinkClick(link.to, $event, navigate)"
                    >
                      {{ link.label }}
                    </a>
                  </router-link>
                  <router-link
                    v-else
                    :to="link.to"
                    class="inline-block py-0.5 font-sans text-sm text-ice/75 transition-colors hover:text-cyan-vibrant focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-neon"
                  >
                    {{ link.label }}
                  </router-link>
                </li>
              </ul>
            </div>
          </div>

          <div class="border-t border-white/10 pt-6">
            <h3 class="font-display text-sm font-bold text-white">
              Newsletter
            </h3>
            <p class="mt-1 font-sans text-xs text-ice/65">
              Receba novidades sobre nossos produtos, cases e notas técnicas.
            </p>
            <form
              novalidate
              class="mt-3 flex flex-col gap-2.5 sm:flex-row"
              @submit.prevent="subscribeNewsletter"
            >
              <label for="newsletter-email" class="sr-only">
                Seu e-mail para newsletter
              </label>
              <input
                id="newsletter-email"
                v-model="newsletterEmail"
                name="newsletter_email"
                type="email"
                autocomplete="email"
                :aria-invalid="Boolean(newsletterError)"
                :aria-describedby="newsletterError ? 'newsletter-error' : undefined"
                placeholder="Digite seu e-mail"
                class="min-h-11 flex-1 rounded-xl border border-navy bg-graphite px-4 font-sans text-base text-ice placeholder:text-ice/45 focus:border-cyan-vibrant focus:outline-2 focus-visible:outline-cyan-neon sm:text-sm"
                @input="newsletterError = ''"
              />
              <button
                type="submit"
                class="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-xl bg-cyan-vibrant px-5 font-sans text-sm font-semibold text-deep-blue transition-colors hover:bg-cyan-neon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-neon"
              >
                Assinar
              </button>
            </form>
            <p
              v-if="newsletterError"
              id="newsletter-error"
              role="alert"
              class="mt-2 font-sans text-xs text-error"
            >
              {{ newsletterError }}
            </p>
            <p
              v-if="newsletterFeedback"
              role="status"
              aria-live="polite"
              class="mt-2 font-sans text-xs text-turquoise"
            >
              {{ newsletterFeedback }}
            </p>
          </div>
        </div>
      </div>

      <div
        class="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center font-sans text-xs text-ice/60 sm:flex-row"
      >
        <p>© 2026 Kurae Solutions. Todos os direitos reservados.</p>
        <p>Soluções que nascem do cuidado.</p>
      </div>
    </div>
  </footer>
</template>
