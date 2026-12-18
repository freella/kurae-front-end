<script setup lang="ts">
import { ref } from 'vue'
import type { Project } from '@/data/projects'
import { projects } from '@/data/projects'
import ProjectCard from '@/components/projects/ProjectCard.vue'
import ProjectModal from '@/components/projects/ProjectModal.vue'

const activeProject = ref<Project | null>(null)

function openModal(project: Project) {
  activeProject.value = project
}

function closeModal() {
  activeProject.value = null
}
</script>

<template>
  <section
    id="projetos"
    class="w-full overflow-hidden border-b border-white/10 bg-deep-blue py-20 sm:py-24"
    aria-labelledby="projects-heading"
  >
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <header class="mb-12 max-w-2xl">
        <h2
          id="projects-heading"
          class="mb-3 font-display text-3xl font-bold leading-[1.1] text-white sm:text-4xl"
        >
          Portfólio de Produtos &amp; Cases
        </h2>
        <p class="font-sans text-base leading-relaxed text-ice/75">
          Do licenciamento público em saúde à gestão de projetos
          governamentais — sistemas que resolvem problemas reais com arquitetura
          pensada para crescer.
        </p>
      </header>

      <div
        class="grid grid-cols-1 gap-6 md:grid-cols-2"
        role="list"
        aria-label="Projetos da Kurae Solutions"
      >
        <ProjectCard
          v-for="project in projects"
          :key="project.slug"
          :project="project"
          @open="openModal"
        />
      </div>
    </div>

    <ProjectModal :project="activeProject" @close="closeModal" />
  </section>
</template>
