<script setup lang="ts">
import SiteHeader from '@/components/layout/SiteHeader.vue'
import SiteFooter from '@/components/layout/SiteFooter.vue'
</script>

<template>
  <div class="min-h-screen bg-deep-blue text-ice">
    <SiteHeader />

    <main class="py-16 sm:py-20">
      <article class="mx-auto max-w-3xl space-y-6 px-4 sm:px-6 lg:px-8">
        <header class="border-b border-white/10 pb-6">
          <h1 class="font-display text-3xl font-bold text-white sm:text-4xl">
            Termos de Uso
          </h1>
          <p class="mt-2 font-mono text-xs text-ice/60">
            Kurae Solutions · Site Institucional
          </p>
        </header>

        <section class="space-y-3 font-sans text-sm leading-relaxed text-ice/80">
          <h2 class="font-display text-xl font-bold text-white">
            1. Finalidade informativa
          </h2>
          <p>
            Este site apresenta os serviços, portfólio e soluções da Kurae
            Solutions. Simulações interativas e respostas da Kura AI têm caráter
            demonstrativo e não substituem proposta formal ou avaliação técnica
            dedicada.
          </p>
        </section>

        <section class="space-y-3 font-sans text-sm leading-relaxed text-ice/80">
          <h2 class="font-display text-xl font-bold text-white">
            2. Soluções em saúde
          </h2>
          <p>
            As ferramentas exibidas para ambientes de saúde, incluindo a Rede
            Vitalis, atuam exclusivamente como apoio operacional e não
            substituem avaliação, conduta ou diagnóstico profissional.
          </p>
        </section>

        <section class="space-y-3 font-sans text-sm leading-relaxed text-ice/80">
          <h2 class="font-display text-xl font-bold text-white">
            3. Propriedade intelectual
          </h2>
          <p>
            Marcas, logotipos, textos e interfaces exibidos pertencem à Kurae
            Solutions ou aos respectivos titulares indicados nos cases.
          </p>
        </section>
      </article>
    </main>

    <SiteFooter />
  </div>
</template>
