<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import kuraeSymbolSvg from '@/assets/brand/logo-v01-primary.svg'
import KuraAiChatPanel from '@/components/landing/KuraAiChatPanel.vue'
import { useConsent } from '@/composables/useConsent'
import { useKuraAiChat } from '@/composables/useKuraAiChat'

const route = useRoute()
const { hasDecided } = useConsent()
const { isWidgetOpen, openWidget, closeWidget } = useKuraAiChat()

const fabButtonRef = ref<HTMLButtonElement | null>(null)
const dialogRef = ref<HTMLDivElement | null>(null)
const panelRef = ref<InstanceType<typeof KuraAiChatPanel> | null>(null)
let previouslyFocused: HTMLElement | null = null

const isPublicRoute = computed(() => {
  if (!route) return true
  return route.meta?.layout !== 'auth' && !route.meta?.requiresAuth
})

let desktopMediaQuery: MediaQueryList | null = null

function handleDesktopBreakpoint(event: MediaQueryListEvent) {
  if (event.matches && isWidgetOpen.value) {
    closeWidget()
  }
}

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  const selectors =
    'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
  return Array.from(container.querySelectorAll<HTMLElement>(selectors))
}

function handleKeydown(event: KeyboardEvent) {
  if (!isWidgetOpen.value) return

  if (event.key === 'Escape') {
    closeWidget()
    return
  }

  if (event.key === 'Tab' && dialogRef.value) {
    const focusable = getFocusableElements(dialogRef.value)
    if (!focusable.length) return

    const first = focusable[0]!
    const last = focusable[focusable.length - 1]!
    const active = document.activeElement

    if (event.shiftKey && active === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && active === last) {
      event.preventDefault()
      first.focus()
    }
  }
}

function setBodyScrollLock(locked: boolean) {
  if (typeof document === 'undefined') return
  document.body.style.overflow = locked ? 'hidden' : ''
}

watch(isWidgetOpen, (open) => {
  if (typeof window === 'undefined') return
  if (open) {
    previouslyFocused =
      typeof document !== 'undefined' && document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null
    window.addEventListener('keydown', handleKeydown)
    setBodyScrollLock(true)
    void nextTick(() => {
      panelRef.value?.focusCloseButton()
    })
  } else {
    window.removeEventListener('keydown', handleKeydown)
    setBodyScrollLock(false)
    void nextTick(() => {
      if (hasDecided.value && fabButtonRef.value) {
        fabButtonRef.value.focus()
      } else {
        previouslyFocused?.focus()
      }
      previouslyFocused = null
    })
  }
})

watch(
  () => route?.hash,
  (hash) => {
    if (
      hash === '#kura-ai' &&
      isPublicRoute.value &&
      typeof window !== 'undefined' &&
      window.innerWidth < 768
    ) {
      openWidget()
    }
  },
  { immediate: true },
)

watch(isPublicRoute, (allowed) => {
  if (!allowed && isWidgetOpen.value) {
    closeWidget()
  }
})

onMounted(() => {
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    desktopMediaQuery = window.matchMedia('(min-width: 768px)')
    desktopMediaQuery.addEventListener('change', handleDesktopBreakpoint)
  }
})

onUnmounted(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', handleKeydown)
  }
  desktopMediaQuery?.removeEventListener('change', handleDesktopBreakpoint)
  setBodyScrollLock(false)
})
</script>

<template>
  <div v-if="isPublicRoute" class="md:hidden">
    <button
      v-show="!isWidgetOpen && hasDecided"
      ref="fabButtonRef"
      type="button"
      aria-label="Abrir chat Kura AI"
      :aria-expanded="isWidgetOpen"
      aria-controls="kura-ai-mobile-dialog"
      class="fixed right-4 bottom-5 z-40 inline-flex h-14 w-14 cursor-pointer items-center justify-center rounded-full border border-cyan-vibrant/60 bg-graphite/95 shadow-[0_10px_28px_rgba(4,188,253,0.32)] backdrop-blur-md transition-[transform,border-color] duration-200 hover:scale-105 hover:border-cyan-neon focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-neon active:scale-95 motion-reduce:transition-none"
      @click="openWidget"
    >
      <img
        :src="kuraeSymbolSvg"
        alt=""
        aria-hidden="true"
        class="h-7 w-7 object-contain"
        width="28"
        height="28"
      />
    </button>

    <div
      v-if="isWidgetOpen"
      class="fixed inset-0 z-48 bg-deep-blue/70 backdrop-blur-xs"
      aria-hidden="true"
      @click="closeWidget"
    />

    <div
      v-if="isWidgetOpen"
      id="kura-ai-mobile-dialog"
      ref="dialogRef"
      role="dialog"
      aria-modal="true"
      aria-labelledby="kura-ai-widget-title"
      class="fixed inset-x-3 bottom-3 z-50"
    >
      <KuraAiChatPanel
        ref="panelRef"
        mode="widget"
        input-id="kura-ai-widget-input"
        title-id="kura-ai-widget-title"
        @close="closeWidget"
      />
    </div>
  </div>
</template>
