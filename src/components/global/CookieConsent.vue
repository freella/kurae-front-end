<script setup lang="ts">
import { useConsent } from '@/composables/useConsent'

const { hasDecided, acceptAll, rejectOptional } = useConsent()
</script>

<template>
  <aside
    v-if="!hasDecided"
    role="region"
    aria-label="Preferências de cookies e privacidade"
    class="fixed right-4 bottom-4 left-4 z-45 mx-auto max-w-2xl rounded-2xl border border-sky-electric/35 bg-graphite/95 p-5 shadow-2xl backdrop-blur-md sm:right-6 sm:bottom-6 sm:left-auto"
  >
    <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div class="space-y-1">
        <p class="font-display text-sm font-bold text-white">
          Privacidade e cookies (LGPD)
        </p>
        <p class="font-sans text-xs leading-relaxed text-ice/75">
          Usamos armazenamento essencial para funcionamento do site. Métricas de
          navegação só são ativadas com a sua autorização.
          <router-link
            to="/privacidade"
            class="ml-1 font-medium text-cyan-vibrant underline-offset-4 hover:underline"
          >
            Saiba mais
          </router-link>
        </p>
      </div>

      <div class="flex shrink-0 flex-wrap items-center gap-2.5">
        <button
          type="button"
          class="min-h-10 cursor-pointer rounded-lg border border-white/15 bg-deep-blue px-3.5 font-sans text-xs font-medium text-ice/85 transition-colors hover:border-sky-electric hover:text-cyan-vibrant focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-neon"
          @click="rejectOptional"
        >
          Apenas essenciais
        </button>
        <button
          type="button"
          class="min-h-10 cursor-pointer rounded-lg bg-cyan-vibrant px-4 font-sans text-xs font-semibold text-deep-blue transition-colors hover:bg-cyan-neon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-neon"
          @click="acceptAll"
        >
          Aceitar métricas
        </button>
      </div>
    </div>
  </aside>
</template>
