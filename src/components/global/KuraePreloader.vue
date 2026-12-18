<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { usePreferredReducedMotion } from '@vueuse/core'
import {
  KURAE_EMBLEM_GROUP_TRANSFORM,
  KURAE_EMBLEM_PATHS,
  KURAE_EMBLEM_VIEWBOX,
} from '@/assets/brand/kuraeEmblemPaths'
import kuraeWordmarkSvg from '@/assets/brand/logo-v02-secondary.svg'

const INTRO_SESSION_KEY = 'kurae_intro_seen_v1'
const RING_DURATION_MS = 1050
const RING_RADIUS = 70
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS

const reducedMotion = usePreferredReducedMotion()

const isVisible = ref(false)
const isActive = ref(false)
const isLockup = ref(false)
const isShimmering = ref(false)
const isFadingOut = ref(false)
const isCurtainOpen = ref(false)
const isFastExit = ref(false)
const progress = ref(0)

let rafId: number | null = null
let previousBodyOverflow = ''
let bodyLocked = false
const timers: ReturnType<typeof setTimeout>[] = []

const ringDashOffset = computed(() => {
  const clamped = Math.max(0, Math.min(100, progress.value))
  return (RING_CIRCUMFERENCE - (clamped / 100) * RING_CIRCUMFERENCE).toFixed(3)
})

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

function schedule(fn: () => void, delayMs: number) {
  timers.push(setTimeout(fn, delayMs))
}

function lockScroll() {
  if (typeof document === 'undefined' || bodyLocked) return
  previousBodyOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
  bodyLocked = true
}

function unlockScroll() {
  if (typeof document === 'undefined' || !bodyLocked) return
  document.body.style.overflow = previousBodyOverflow
  bodyLocked = false
}

function clearSequence() {
  if (rafId !== null) {
    cancelAnimationFrame(rafId)
    rafId = null
  }
  while (timers.length > 0) {
    const id = timers.pop()
    if (id !== undefined) clearTimeout(id)
  }
}

function markSeen() {
  try {
    window.sessionStorage.setItem(INTRO_SESSION_KEY, '1')
  } catch {
    // Ignora falha de sessionStorage em ambientes restritos
  }
}

function skipIntro() {
  if (!isVisible.value) return
  clearSequence()
  markSeen()
  unlockScroll()
  isFastExit.value = true
  isFadingOut.value = true
  isCurtainOpen.value = true

  schedule(() => {
    isVisible.value = false
  }, 360)
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && isVisible.value && !isCurtainOpen.value) {
    skipIntro()
  }
}

function startSequence() {
  clearSequence()

  isVisible.value = true
  isActive.value = false
  isLockup.value = false
  isShimmering.value = false
  isFadingOut.value = false
  isCurtainOpen.value = false
  isFastExit.value = false
  progress.value = 0
  lockScroll()

  rafId = requestAnimationFrame(() => {
    isActive.value = true

    const startTime = performance.now()

    const animateRing = (now: number) => {
      const elapsed = now - startTime
      const t = Math.min(1, elapsed / RING_DURATION_MS)
      const eased = easeInOutCubic(t)
      progress.value = eased * 100

      if (t < 1) {
        rafId = requestAnimationFrame(animateRing)
      } else {
        rafId = null

        // 1. Anel completa 100%: expande/some, K desliza e "Kurae" abre ao lado + shimmer
        schedule(() => {
          isLockup.value = true
          isShimmering.value = true
        }, 70)

        // 2. Pausa breve na assinatura completa e fade-out suave do palco central
        schedule(() => {
          isFadingOut.value = true
        }, 900)

        // 3. Abertura da cortina lateral para a esquerda
        schedule(() => {
          markSeen()
          unlockScroll()
          isCurtainOpen.value = true
        }, 1160)

        // 4. Desmonta o overlay após o término da cortina
        schedule(() => {
          isVisible.value = false
        }, 1920)
      }
    }

    rafId = requestAnimationFrame(animateRing)
  })
}

onMounted(() => {
  if (typeof window === 'undefined') return
  window.addEventListener('keydown', onKeydown)

  if (reducedMotion.value === 'reduce') return

  let alreadySeen = false
  try {
    alreadySeen = window.sessionStorage.getItem(INTRO_SESSION_KEY) === '1'
  } catch {
    alreadySeen = false
  }
  if (alreadySeen) return

  startSequence()
})

onUnmounted(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', onKeydown)
  }
  clearSequence()
  unlockScroll()
})
</script>

<template>
  <div
    v-if="isVisible"
    role="status"
    aria-live="polite"
    :aria-hidden="isCurtainOpen ? 'true' : undefined"
    aria-label="Carregando experiência institucional Kurae Solutions"
    class="preloader fixed inset-0 z-50 flex select-none items-center justify-center overflow-hidden bg-deep-blue px-6"
    :class="{
      'is-curtain-open': isCurtainOpen,
      'is-fast-exit': isFastExit,
    }"
  >
    <div
      class="loader-stage relative flex items-center justify-center"
      :class="{
        'is-active': isActive,
        'is-lockup': isLockup,
        'is-fading-out': isFadingOut,
      }"
    >
      <!-- Anel circular SVG de progresso -->
      <div class="ring-wrapper pointer-events-none" aria-hidden="true">
        <svg class="progress-ring" viewBox="0 0 156 156">
          <defs>
            <linearGradient id="kurae-curtain-ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#5DFCED" />
              <stop offset="48%" stop-color="#2EF8FD" />
              <stop offset="100%" stop-color="#04BCFD" />
            </linearGradient>
          </defs>
          <circle class="progress-ring__track" cx="78" cy="78" :r="RING_RADIUS" />
          <circle
            class="progress-ring__bar"
            cx="78"
            cy="78"
            :r="RING_RADIUS"
            :stroke-dasharray="RING_CIRCUMFERENCE"
            :stroke-dashoffset="ringDashOffset"
          />
        </svg>
      </div>

      <!-- Lockup horizontal: Símbolo "K" oficial + Wordmark "Kurae" oficial -->
      <div class="brand-lockup relative z-10 flex items-center justify-center">
        <svg
          class="kurae-symbol shrink-0"
          :viewBox="KURAE_EMBLEM_VIEWBOX"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Símbolo Kurae"
        >
          <defs>
            <linearGradient
              id="kurae-curtain-leg-grad"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(-169.38671875,-213.69921875)"
              x1="183.8715"
              y1="63.312"
              x2="385.2622"
              y2="132.6564"
            >
              <stop offset="0%" stop-color="#0D87FD" />
              <stop offset="45%" stop-color="#04BCFD" />
              <stop offset="72%" stop-color="#2EF8FD" />
              <stop offset="100%" stop-color="#5DFCED" />
            </linearGradient>

            <linearGradient
              id="kurae-curtain-top-grad"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(-74.0703125,-36.05078125)"
              x1="179.6016"
              y1="-18.8769"
              x2="-17.0933"
              y2="1.7966"
            >
              <stop offset="0%" stop-color="#04BCFD" />
              <stop offset="45%" stop-color="#16DEFD" />
              <stop offset="78%" stop-color="#2EF8FD" />
              <stop offset="100%" stop-color="#5DFCED" />
            </linearGradient>

            <linearGradient
              id="kurae-curtain-sweep-grad"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(-292,-1)"
              x1="302.5835"
              y1="-21.1587"
              x2="-14.9957"
              y2="1.0486"
            >
              <stop offset="0%" stop-color="#0D87FD" />
              <stop offset="38%" stop-color="#04BCFD" />
              <stop offset="68%" stop-color="#2EF8FD" />
              <stop offset="100%" stop-color="#5DFCED" />
            </linearGradient>

            <linearGradient id="kurae-curtain-shimmer" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0" />
              <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.55" />
              <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0" />
            </linearGradient>

            <clipPath id="kurae-curtain-clip">
              <path
                :d="KURAE_EMBLEM_PATHS.bottomLeg.d"
                :transform="KURAE_EMBLEM_PATHS.bottomLeg.transform"
              />
              <path
                :d="KURAE_EMBLEM_PATHS.topLeft.d"
                :transform="KURAE_EMBLEM_PATHS.topLeft.transform"
              />
              <path
                :d="KURAE_EMBLEM_PATHS.mainSweep.d"
                :transform="KURAE_EMBLEM_PATHS.mainSweep.transform"
              />
            </clipPath>
          </defs>

          <g :transform="KURAE_EMBLEM_GROUP_TRANSFORM">
            <g class="k-piece k-piece--3">
              <path
                :d="KURAE_EMBLEM_PATHS.bottomLeg.d"
                :transform="KURAE_EMBLEM_PATHS.bottomLeg.transform"
                fill="url(#kurae-curtain-leg-grad)"
              />
            </g>

            <g class="k-piece k-piece--1">
              <path
                :d="KURAE_EMBLEM_PATHS.topLeft.d"
                :transform="KURAE_EMBLEM_PATHS.topLeft.transform"
                fill="url(#kurae-curtain-top-grad)"
              />
            </g>

            <g class="k-piece k-piece--2">
              <path
                :d="KURAE_EMBLEM_PATHS.mainSweep.d"
                :transform="KURAE_EMBLEM_PATHS.mainSweep.transform"
                fill="url(#kurae-curtain-sweep-grad)"
              />
            </g>

            <g clip-path="url(#kurae-curtain-clip)">
              <rect
                x="-120"
                y="-100"
                width="95"
                height="600"
                fill="url(#kurae-curtain-shimmer)"
                class="k-shimmer"
                :class="{ 'is-shimmering': isShimmering }"
              />
            </g>
          </g>
        </svg>

        <div class="wordmark-slot flex items-center overflow-hidden">
          <img
            :src="kuraeWordmarkSvg"
            alt="Kurae"
            class="kurae-wordmark shrink-0"
            width="192"
            height="54"
          />
        </div>
      </div>
    </div>

    <button
      type="button"
      class="absolute bottom-6 left-1/2 inline-flex min-h-11 -translate-x-1/2 cursor-pointer items-center justify-center rounded-lg px-4 font-mono text-xs text-ice/75 underline-offset-4 transition-colors hover:text-cyan-vibrant hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-neon"
      @click="skipIntro"
    >
      Pular intro
    </button>
  </div>
</template>

<style scoped>
.preloader {
  contain: layout style;
  background-image: radial-gradient(
    circle at 50% 50%,
    rgba(46, 248, 253, 0.1) 0%,
    rgba(4, 188, 253, 0.04) 32%,
    transparent 65%
  );
  transform: translateX(0);
  transition: transform 0.72s cubic-bezier(0.77, 0, 0.175, 1);
  will-change: transform;
}

.preloader::after {
  content: '';
  position: absolute;
  top: 0;
  right: 0;
  width: 1px;
  height: 100%;
  background: linear-gradient(
    to bottom,
    transparent 0%,
    rgba(46, 248, 253, 0.35) 50%,
    transparent 100%
  );
  pointer-events: none;
}

.preloader.is-curtain-open {
  transform: translateX(-100%);
  pointer-events: none;
}

.preloader.is-fast-exit {
  transition-duration: 0.34s;
}

.loader-stage {
  width: min(88vw, 420px);
  height: 180px;
  transition:
    opacity 0.36s ease,
    transform 0.36s ease;
}

.loader-stage.is-fading-out {
  opacity: 0;
  transform: scale(0.96);
}

.ring-wrapper {
  position: absolute;
  width: 156px;
  height: 156px;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%) scale(0.92);
  opacity: 0;
  transition:
    opacity 0.5s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}

.loader-stage.is-active .ring-wrapper {
  opacity: 1;
  transform: translate(-50%, -50%) scale(1);
}

.loader-stage.is-lockup .ring-wrapper {
  opacity: 0;
  transform: translate(-50%, -50%) scale(1.22);
  transition:
    opacity 0.45s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}

.progress-ring {
  width: 100%;
  height: 100%;
  overflow: visible;
}

.progress-ring__track {
  fill: none;
  stroke: rgba(255, 255, 255, 0.08);
  stroke-width: 2;
}

.progress-ring__bar {
  fill: none;
  stroke: url(#kurae-curtain-ring-grad);
  stroke-width: 2.5;
  stroke-linecap: round;
  transform: rotate(-90deg);
  transform-origin: 78px 78px;
  filter: drop-shadow(0 0 8px rgba(46, 248, 253, 0.45));
}

.kurae-symbol {
  width: 72px;
  height: 75px;
  transform: translateX(0);
  transition: transform 0.68s cubic-bezier(0.22, 1, 0.36, 1);
  filter: drop-shadow(0 6px 20px rgba(4, 188, 253, 0.2));
}

.loader-stage.is-lockup .kurae-symbol {
  transform: translateX(-8px);
}

.k-piece {
  opacity: 0;
  transform: translateY(24px);
  clip-path: inset(100% 0% 0% 0%);
  transition:
    transform 0.68s cubic-bezier(0.16, 1, 0.3, 1),
    opacity 0.5s ease,
    clip-path 0.68s cubic-bezier(0.16, 1, 0.3, 1);
}

.loader-stage.is-active .k-piece--1 {
  opacity: 1;
  transform: translateY(0);
  clip-path: inset(0% 0% 0% 0%);
  transition-delay: 0.06s;
}

.loader-stage.is-active .k-piece--2 {
  opacity: 1;
  transform: translateY(0);
  clip-path: inset(0% 0% 0% 0%);
  transition-delay: 0.2s;
}

.loader-stage.is-active .k-piece--3 {
  opacity: 1;
  transform: translateY(0);
  clip-path: inset(0% 0% 0% 0%);
  transition-delay: 0.34s;
}

.k-shimmer {
  opacity: 0;
}

@keyframes kuraeShimmerSweep {
  0% {
    transform: translateX(-240px) translateY(150px) rotate(-32deg);
    opacity: 0;
  }
  25% {
    opacity: 0.85;
  }
  75% {
    opacity: 0.85;
  }
  100% {
    transform: translateX(320px) translateY(-160px) rotate(-32deg);
    opacity: 0;
  }
}

.k-shimmer.is-shimmering {
  animation: kuraeShimmerSweep 0.85s cubic-bezier(0.4, 0, 0.2, 1) forwards;
}

.wordmark-slot {
  width: 0;
  transition: width 0.68s cubic-bezier(0.22, 1, 0.36, 1);
}

.loader-stage.is-lockup .wordmark-slot {
  width: 204px;
}

.kurae-wordmark {
  width: 192px;
  height: auto;
  margin-left: 8px;
  opacity: 0;
  transform: translateY(22px);
  clip-path: inset(100% 0% 0% 0%);
  transition:
    transform 0.62s cubic-bezier(0.16, 1, 0.3, 1) 0.12s,
    opacity 0.45s ease 0.12s,
    clip-path 0.62s cubic-bezier(0.16, 1, 0.3, 1) 0.12s;
}

.loader-stage.is-lockup .kurae-wordmark {
  opacity: 1;
  transform: translateY(0);
  clip-path: inset(0% 0% 0% 0%);
}

@media (max-width: 480px) {
  .loader-stage.is-lockup .wordmark-slot {
    width: 162px;
  }

  .kurae-wordmark {
    width: 152px;
  }

  .kurae-symbol {
    width: 58px;
    height: 60px;
  }
}
</style>
