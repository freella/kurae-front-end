<script setup lang="ts">
import type { Project } from '@/data/projects'
import GoldenSpiral from './GoldenSpiral.vue'

defineProps<{
  project: Project
}>()

defineEmits<{
  open: [project: Project]
}>()
</script>

<template>
  <article class="flex h-full w-full" role="listitem">
    <button
      type="button"
      class="project-card group relative flex min-h-[272px] w-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-navy/55 bg-gradient-to-br from-graphite to-deep-blue p-0 text-left font-sans text-ice transition-[transform,border-color] duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2"
      :style="{ '--accent': project.accentColor || 'var(--color-cyan-vibrant)' }"
      :aria-label="`Ver detalhes do projeto ${project.name}`"
      @click="$emit('open', project)"
    >
      <img
        v-if="project.cover"
        class="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover opacity-15"
        :src="project.cover"
        alt=""
        aria-hidden="true"
      />
      <GoldenSpiral
        class="pointer-events-none absolute -right-12 -bottom-12 z-1 shrink-0"
        :size="220"
        :color="project.accentColor || '#16defd'"
        :opacity="0.12"
      />

      <div class="relative z-2 flex h-full w-full flex-col p-6">
        <div class="mb-6 flex items-center justify-between gap-3">
          <span
            class="card-tag rounded-md px-2.5 py-1 text-xs font-semibold tracking-wide"
          >
            {{ project.tag }}
          </span>
          <span class="font-mono text-xs text-ice/60">{{ project.year }}</span>
        </div>

        <div class="mb-6">
          <h3 class="mb-2.5 font-display text-2xl font-bold leading-tight text-white">
            {{ project.name }}
          </h3>
          <p class="font-sans text-sm leading-relaxed text-ice/80">
            {{ project.shortDesc }}
          </p>
        </div>

        <div
          class="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4"
        >
          <ul
            class="card-stack m-0 flex min-w-0 flex-wrap gap-1.5 list-none p-0"
            aria-label="Tecnologias"
          >
            <li
              v-for="tech in project.stack.slice(0, 3)"
              :key="tech"
              class="text-xs text-ice/65"
            >
              {{ tech }}
            </li>
            <li v-if="project.stack.length > 3" class="text-xs text-ice/65">
              +{{ project.stack.length - 3 }}
            </li>
          </ul>
          <span
            class="card-cta shrink-0 text-xs font-semibold underline-offset-4 group-hover:underline"
            aria-hidden="true"
          >
            Ver detalhes
          </span>
        </div>
      </div>

      <span
        class="card-accent-line absolute bottom-0 left-0 z-3 h-0.5 w-0 transition-[width] duration-300 group-hover:w-full group-focus-visible:w-full"
        aria-hidden="true"
      />
    </button>
  </article>
</template>

<style scoped>
.project-card {
  --accent: var(--color-cyan-vibrant);
}

.project-card:hover {
  border-color: var(--accent);
}

.project-card:focus-visible {
  outline-color: var(--accent);
}

.card-tag {
  background: color-mix(in srgb, var(--accent) 14%, transparent);
  color: var(--accent);
}

.card-cta {
  color: var(--accent);
}

.card-accent-line {
  background: var(--accent);
}

.card-stack li + li::before {
  margin-right: 6px;
  color: rgba(238, 247, 250, 0.3);
  content: '/';
}

@media (prefers-reduced-motion: reduce) {
  .project-card,
  .card-accent-line {
    transition: none;
  }
}
</style>
