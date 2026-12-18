<script setup lang="ts">
import { nextTick, onUnmounted, ref, watch } from 'vue'
import { usePreferredReducedMotion } from '@vueuse/core'
import kuraeSymbolSvg from '@/assets/brand/logo-v01-primary.svg'
import { useKuraAiChat } from '@/composables/useKuraAiChat'

const props = withDefaults(
  defineProps<{
    mode?: 'inline' | 'widget'
    inputId?: string
    titleId?: string
  }>(),
  {
    mode: 'inline',
    inputId: 'kura-ai-input',
    titleId: undefined,
  },
)

const emit = defineEmits<{
  close: []
}>()

const reducedMotion = usePreferredReducedMotion()
const chatLogRef = ref<HTMLDivElement | null>(null)
const closeButtonRef = ref<HTMLButtonElement | null>(null)

const {
  promptSuggestions,
  messages,
  userInput,
  isStreaming,
  canSend,
  submitQuestion,
  stopStreamTimer,
  resetConversation,
} = useKuraAiChat()

function scrollToBottom() {
  void nextTick(() => {
    const el = chatLogRef.value
    if (el && typeof el.scrollTo === 'function') {
      el.scrollTo({
        top: el.scrollHeight,
        behavior: reducedMotion.value === 'reduce' ? 'auto' : 'smooth',
      })
    } else if (el) {
      el.scrollTop = el.scrollHeight
    }
  })
}

watch(
  () => messages.value.map((item) => item.text).join('|'),
  () => {
    scrollToBottom()
  },
)

function handleLinkClick() {
  if (props.mode === 'widget') {
    emit('close')
  }
}

function focusCloseButton() {
  closeButtonRef.value?.focus()
}

defineExpose({ focusCloseButton })

onUnmounted(() => {
  stopStreamTimer()
})
</script>

<template>
  <div
    class="flex flex-col overflow-hidden rounded-2xl border border-sky-electric/30 bg-graphite/95 shadow-[0_20px_60px_rgba(1,22,86,0.45)]"
    :class="mode === 'widget' ? 'h-full max-h-[82dvh]' : ''"
  >
    <div
      class="flex shrink-0 items-center justify-between gap-2 border-b border-white/10 bg-petrol/40 px-4 py-3 sm:px-5 sm:py-3.5"
    >
      <div class="flex min-w-0 items-center gap-2.5">
        <img
          :src="kuraeSymbolSvg"
          alt=""
          aria-hidden="true"
          class="h-6 w-6 shrink-0 object-contain"
          width="24"
          height="24"
        />
        <div class="min-w-0">
          <span
            :id="titleId"
            class="block truncate font-display text-sm font-semibold text-white"
          >
            Kura AI · Assistente Institucional
          </span>
          <span
            v-if="mode === 'widget'"
            class="block font-mono text-[11px] text-turquoise/90"
          >
            Demonstração guiada
          </span>
        </div>
      </div>

      <div class="flex shrink-0 items-center gap-2">
        <span
          v-if="mode === 'inline'"
          class="rounded-md border border-cyan-vibrant/30 bg-deep-blue/70 px-2.5 py-1 font-mono text-xs text-turquoise"
        >
          Demonstração guiada
        </span>
        <button
          v-if="messages.length > 1"
          type="button"
          class="min-h-11 cursor-pointer rounded-lg border border-white/15 bg-deep-blue/60 px-3 font-sans text-xs font-medium text-ice/80 transition-colors hover:border-cyan-vibrant/60 hover:text-cyan-vibrant focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-neon"
          @click="resetConversation"
        >
          Limpar
        </button>
        <button
          v-if="mode === 'widget'"
          ref="closeButtonRef"
          type="button"
          aria-label="Fechar Kura AI"
          class="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-deep-blue/70 text-ice/85 transition-colors hover:border-cyan-vibrant/60 hover:text-cyan-vibrant focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-neon"
          @click="emit('close')"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>
      </div>
    </div>

    <div
      ref="chatLogRef"
      class="space-y-4 overflow-y-auto p-4 [scrollbar-color:rgba(22,222,253,0.35)_transparent] [scrollbar-width:thin] sm:p-6"
      :class="mode === 'widget' ? 'min-h-0 flex-1' : 'max-h-[340px]'"
      aria-live="polite"
    >
      <div
        v-for="msg in messages"
        :key="msg.id"
        class="flex"
        :class="msg.role === 'user' ? 'justify-end' : 'justify-start'"
      >
        <div
          class="max-w-[88%] rounded-2xl px-4 py-3 font-sans text-sm leading-relaxed sm:max-w-[75%]"
          :class="
            msg.role === 'user'
              ? 'bg-cyan-vibrant font-medium text-deep-blue'
              : 'border border-white/10 bg-deep-blue/85 text-ice/90'
          "
        >
          <p class="break-words [overflow-wrap:anywhere]">{{ msg.text || '...' }}</p>
          <div
            v-if="msg.role === 'assistant' && msg.sourceLabel && msg.sourceHref && msg.text"
            class="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-2 text-xs"
          >
            <router-link
              :to="msg.sourceHref"
              class="font-medium text-cyan-vibrant underline-offset-4 hover:underline"
              @click="handleLinkClick"
            >
              Referência: {{ msg.sourceLabel }}
            </router-link>
            <router-link
              to="/contato"
              class="text-ice/75 transition-colors hover:text-turquoise"
              @click="handleLinkClick"
            >
              Falar com a equipe
            </router-link>
          </div>
        </div>
      </div>
    </div>

    <div class="shrink-0 border-t border-white/10 bg-deep-blue/60 px-4 py-3.5 sm:px-6 sm:py-4">
      <div class="relative mb-3">
        <div
          class="flex gap-2"
          :class="
            mode === 'widget'
              ? 'overflow-x-auto pr-8 pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
              : 'flex-wrap'
          "
        >
          <button
            v-for="prompt in promptSuggestions"
            :key="prompt"
            type="button"
            :disabled="isStreaming"
            class="min-h-11 cursor-pointer rounded-lg border border-navy/70 bg-graphite px-3 py-1.5 font-sans text-xs font-medium text-ice/85 transition-colors hover:border-cyan-vibrant/70 hover:text-cyan-vibrant focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-neon disabled:cursor-not-allowed disabled:opacity-50"
            :class="mode === 'widget' ? 'shrink-0 whitespace-nowrap' : ''"
            @click="submitQuestion(prompt)"
          >
            {{ prompt }}
          </button>
        </div>
        <div
          v-if="mode === 'widget'"
          class="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-deep-blue/95 to-transparent"
          aria-hidden="true"
        />
      </div>

      <form
        class="flex gap-2"
        :class="mode === 'widget' ? 'flex-row items-center' : 'flex-col sm:flex-row'"
        @submit.prevent="submitQuestion()"
      >
        <label :for="inputId" class="sr-only">
          Pergunte algo para a Kura AI
        </label>
        <input
          :id="inputId"
          v-model="userInput"
          type="text"
          maxlength="300"
          :placeholder="
            mode === 'widget'
              ? 'Pergunte sobre a Kurae...'
              : 'Pergunte sobre IA, serviços ou a Rede Vitalis...'
          "
          class="min-h-11 min-w-0 flex-1 rounded-xl border border-navy bg-deep-blue px-3.5 font-sans text-base text-ice placeholder:text-ice/50 focus:border-cyan-vibrant focus:outline-2 focus:outline-offset-2 focus:outline-cyan-neon/40 sm:px-4 sm:text-sm"
        />
        <button
          v-if="isStreaming"
          type="button"
          class="inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-cyan-vibrant/60 bg-deep-blue px-4 font-sans text-sm font-semibold text-cyan-vibrant transition-colors hover:bg-petrol/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-neon sm:px-5"
          @click="stopStreamTimer"
        >
          Parar
        </button>
        <button
          v-else
          type="submit"
          :disabled="!canSend"
          class="inline-flex min-h-11 shrink-0 items-center justify-center rounded-xl px-4 font-sans text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-neon sm:px-5"
          :class="
            canSend
              ? 'cursor-pointer bg-cyan-vibrant text-deep-blue hover:bg-cyan-neon'
              : 'cursor-not-allowed border border-white/15 bg-petrol/65 text-ice/60'
          "
        >
          {{ mode === 'widget' ? 'Enviar' : 'Perguntar' }}
        </button>
      </form>
    </div>
  </div>
</template>
