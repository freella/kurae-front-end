<script setup lang="ts">
import KuraAiChatPanel from '@/components/landing/KuraAiChatPanel.vue'
</script>

<template>
  <section
    id="kura-ai"
    class="hidden border-b border-white/10 bg-deep-blue py-20 sm:py-24 md:block"
    aria-labelledby="kura-ai-title"
  >
    <div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
      <div class="mx-auto mb-10 max-w-2xl text-center">
        <h2
          id="kura-ai-title"
          class="font-display text-3xl font-bold text-white sm:text-4xl"
        >
          Conheça a Kura AI
        </h2>
        <p class="mt-3 font-sans text-base leading-relaxed text-ice/75">
          Experimente nossa demonstração guiada para entender como aplicamos
          inteligência artificial com clareza, citações e transferência humana.
        </p>
      </div>

      <KuraAiChatPanel mode="inline" input-id="kura-ai-input" />
    </div>
  </section>
</template>
