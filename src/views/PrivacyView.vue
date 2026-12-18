<script setup lang="ts">
import SiteHeader from '@/components/layout/SiteHeader.vue'
import SiteFooter from '@/components/layout/SiteFooter.vue'
import { useConsent } from '@/composables/useConsent'

const { analyticsAllowed, reopenBanner } = useConsent()
</script>

<template>
  <div class="min-h-screen bg-deep-blue text-ice">
    <SiteHeader />

    <main class="py-16 sm:py-20">
      <article class="mx-auto max-w-3xl space-y-6 px-4 sm:px-6 lg:px-8">
        <header class="border-b border-white/10 pb-6">
          <h1 class="font-display text-3xl font-bold text-white sm:text-4xl">
            Política de Privacidade
          </h1>
          <p class="mt-2 font-mono text-xs text-ice/60">
            Conformidade LGPD · Kurae Solutions
          </p>
        </header>

        <section class="space-y-3 font-sans text-sm leading-relaxed text-ice/80">
          <h2 class="font-display text-xl font-bold text-white">
            1. Dados coletados
          </h2>
          <p>
            Coletamos apenas os dados fornecidos voluntariamente no formulário
            de contato (nome e e-mail) para responder solicitações de
            diagnóstico e apresentação técnica.
          </p>
        </section>

        <section class="space-y-3 font-sans text-sm leading-relaxed text-ice/80">
          <h2 class="font-display text-xl font-bold text-white">
            2. Cookies e métricas de navegação
          </h2>
          <p>
            Armazenamento essencial é utilizado apenas para lembrar sua escolha
            de privacidade e o estado da animação de abertura da sessão.
            Métricas de navegação só são coletadas após autorização explícita.
          </p>
          <div class="rounded-xl border border-white/10 bg-graphite/80 p-4">
            <p class="text-xs text-ice/75">
              Estado atual das métricas:
              <strong class="text-cyan-vibrant">
                {{ analyticsAllowed ? 'Autorizadas' : 'Apenas essenciais' }}
              </strong>
            </p>
            <button
              type="button"
              class="mt-3 cursor-pointer rounded-lg border border-navy bg-deep-blue px-3.5 py-2 font-sans text-xs font-medium text-ice transition-colors hover:border-cyan-vibrant hover:text-cyan-vibrant"
              @click="reopenBanner"
            >
              Alterar preferência de cookies
            </button>
          </div>
        </section>

        <section class="space-y-3 font-sans text-sm leading-relaxed text-ice/80">
          <h2 class="font-display text-xl font-bold text-white">
            3. Direitos do titular
          </h2>
          <p>
            Você pode solicitar confirmação de tratamento, correção ou exclusão
            dos seus dados pelo e-mail
            <a
              href="mailto:contato@kurae.com"
              class="text-cyan-vibrant underline-offset-4 hover:underline"
            >
              contato@kurae.com
            </a>
            .
          </p>
        </section>
      </article>
    </main>

    <SiteFooter />
  </div>
</template>
