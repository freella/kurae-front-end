<script setup lang="ts">
import { computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import SiteHeader from '@/components/layout/SiteHeader.vue'
import SiteFooter from '@/components/layout/SiteFooter.vue'
import { BLOG_CATEGORIES, blogPosts, type BlogCategory } from '@/data/blog'

const POSTS_PER_PAGE = 6

const route = useRoute()
const router = useRouter()

const searchQuery = computed({
  get: () => (typeof route.query.q === 'string' ? route.query.q : ''),
  set: (value: string) => {
    const query = { ...route.query }
    if (value.trim()) {
      query.q = value
    } else {
      delete query.q
    }
    delete query.pagina
    router.replace({ query })
  },
})

const selectedCategory = computed<'Todos' | BlogCategory>({
  get: () => {
    const raw = typeof route.query.categoria === 'string' ? route.query.categoria : 'Todos'
    return BLOG_CATEGORIES.includes(raw as 'Todos' | BlogCategory)
      ? (raw as 'Todos' | BlogCategory)
      : 'Todos'
  },
  set: (category) => {
    const query = { ...route.query }
    if (category === 'Todos') {
      delete query.categoria
    } else {
      query.categoria = category
    }
    delete query.pagina
    router.replace({ query })
  },
})

const currentPage = computed(() => {
  const raw = Number(route.query.pagina)
  return Number.isInteger(raw) && raw > 0 ? raw : 1
})

const isFiltered = computed(
  () => searchQuery.value.trim().length > 0 || selectedCategory.value !== 'Todos',
)

const featuredPost = computed(() => {
  if (isFiltered.value || currentPage.value !== 1) return null
  return blogPosts.find((post) => post.featured) ?? blogPosts[0] ?? null
})

const filteredPosts = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return blogPosts.filter((post) => {
    const matchesCategory =
      selectedCategory.value === 'Todos' || post.category === selectedCategory.value
    const matchesQuery =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      post.tags.some((tag) => tag.toLowerCase().includes(q))
    return matchesCategory && matchesQuery
  })
})

const listPosts = computed(() => {
  if (!featuredPost.value) return filteredPosts.value
  return filteredPosts.value.filter((post) => post.slug !== featuredPost.value?.slug)
})

const totalPages = computed(() => Math.max(1, Math.ceil(listPosts.value.length / POSTS_PER_PAGE)))

const safePage = computed(() => Math.min(currentPage.value, totalPages.value))

const paginatedPosts = computed(() => {
  const start = (safePage.value - 1) * POSTS_PER_PAGE
  return listPosts.value.slice(start, start + POSTS_PER_PAGE)
})

const pageNumbers = computed(() =>
  Array.from({ length: totalPages.value }, (_, index) => index + 1),
)

watch(totalPages, (max) => {
  if (currentPage.value > max) {
    goToPage(max)
  }
})

function goToPage(page: number) {
  const clamped = Math.min(Math.max(1, page), totalPages.value)
  const query = { ...route.query }
  if (clamped === 1) {
    delete query.pagina
  } else {
    query.pagina = String(clamped)
  }
  router.replace({ query })
}

function clearFilters() {
  router.replace({ query: {} })
}
</script>

<template>
  <div class="min-h-screen bg-deep-blue text-ice">
    <SiteHeader />

    <main id="conteudo-principal" class="py-16 sm:py-20">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <!-- Cabeçalho -->
        <header class="mx-auto max-w-3xl text-center">
          <p
            class="inline-flex items-center gap-2 rounded-full border border-cyan-vibrant/30 bg-petrol/50 px-3.5 py-1 font-mono text-xs text-turquoise"
          >
            Notas técnicas & insights
          </p>
          <h1 class="mt-4 font-display text-4xl font-bold text-white sm:text-5xl">
            Blog Kurae
          </h1>
          <p class="mt-4 font-sans text-base leading-relaxed text-ice/75 sm:text-lg">
            Artigos, novidades e aprendizados práticos sobre engenharia de software,
            IA aplicada e saúde digital.
          </p>
        </header>

        <!-- Busca e Filtros -->
        <section
          class="mx-auto mt-10 max-w-4xl space-y-4"
          aria-label="Busca e filtro de artigos"
        >
          <div class="relative">
            <label for="blog-search" class="sr-only">Buscar artigos</label>
            <input
              id="blog-search"
              v-model="searchQuery"
              type="search"
              name="q"
              placeholder="Buscar artigos por tema (ex: Kura AI, Vitalis, LGPD, API)..."
              class="min-h-12 w-full rounded-xl border border-navy bg-graphite px-4 pr-24 font-sans text-sm text-ice placeholder:text-ice/45 focus:border-cyan-vibrant focus:outline-2 focus:outline-offset-2 focus:outline-cyan-neon/40"
            />
            <button
              v-if="searchQuery"
              type="button"
              class="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer rounded-lg px-2.5 py-1 font-sans text-xs font-medium text-ice/75 transition-colors hover:bg-petrol/60 hover:text-cyan-vibrant focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-neon"
              @click="searchQuery = ''"
            >
              Limpar
            </button>
          </div>

          <div
            class="flex flex-wrap items-center justify-center gap-2"
            role="group"
            aria-label="Filtrar por categoria"
          >
            <button
              v-for="category in BLOG_CATEGORIES"
              :key="category"
              type="button"
              :aria-pressed="selectedCategory === category"
              class="min-h-10 cursor-pointer rounded-lg px-3.5 py-2 font-sans text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-neon"
              :class="
                selectedCategory === category
                  ? 'bg-cyan-vibrant text-deep-blue'
                  : 'border border-navy/60 bg-graphite text-ice/80 hover:border-cyan-vibrant/60 hover:text-cyan-vibrant'
              "
              @click="selectedCategory = category"
            >
              {{ category }}
            </button>
          </div>
        </section>

        <!-- Artigo em Destaque -->
        <section
          v-if="featuredPost"
          class="mt-12"
          aria-labelledby="featured-post-heading"
        >
          <article
            class="grid grid-cols-1 overflow-hidden rounded-3xl border border-sky-electric/35 bg-gradient-to-br from-petrol/55 via-deep-blue to-graphite lg:grid-cols-12"
          >
            <div
              class="flex flex-col justify-between border-b border-white/10 bg-dark-blue/60 p-8 lg:col-span-5 lg:border-r lg:border-b-0"
            >
              <div class="flex items-center justify-between gap-3">
                <span
                  class="rounded-md border border-cyan-vibrant/40 bg-deep-teal/70 px-2.5 py-1 font-mono text-xs font-semibold text-turquoise"
                >
                  Destaque · {{ featuredPost.category }}
                </span>
                <span class="font-mono text-xs text-ice/60">
                  {{ featuredPost.readTime }}
                </span>
              </div>

              <div class="my-8 rounded-2xl border border-white/10 bg-deep-blue/75 p-6">
                <p class="font-mono text-xs uppercase tracking-wider text-cyan-vibrant">
                  Arquitetura em foco
                </p>
                <ul class="mt-3 flex flex-wrap gap-2 list-none p-0 m-0">
                  <li
                    v-for="tag in featuredPost.tags"
                    :key="tag"
                    class="rounded-md border border-navy/70 bg-graphite px-2.5 py-1 font-mono text-xs text-ice/85"
                  >
                    #{{ tag }}
                  </li>
                </ul>
              </div>

              <p class="font-sans text-xs text-ice/65">
                {{ featuredPost.publishedAt }} · Por {{ featuredPost.author }}
              </p>
            </div>

            <div class="flex flex-col justify-between p-8 sm:p-10 lg:col-span-7">
              <div>
                <h2
                  id="featured-post-heading"
                  class="font-display text-2xl font-bold leading-snug text-white sm:text-3xl"
                >
                  {{ featuredPost.title }}
                </h2>
                <p class="mt-4 font-sans text-base leading-relaxed text-ice/80">
                  {{ featuredPost.excerpt }}
                </p>
              </div>

              <div class="mt-8">
                <router-link
                  :to="`/blog/${featuredPost.slug}`"
                  class="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-cyan-vibrant px-6 font-sans text-sm font-semibold text-deep-blue transition-colors hover:bg-cyan-neon focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-neon"
                >
                  Ler artigo
                  <span aria-hidden="true">→</span>
                </router-link>
              </div>
            </div>
          </article>
        </section>

        <!-- Grid de Artigos Recentes -->
        <section class="mt-14" aria-labelledby="recent-posts-heading">
          <div class="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2
                id="recent-posts-heading"
                class="font-display text-2xl font-bold text-white sm:text-3xl"
              >
                {{ isFiltered ? 'Resultados encontrados' : 'Artigos recentes' }}
              </h2>
              <p class="mt-1 font-sans text-sm text-ice/65" role="status" aria-live="polite">
                {{ filteredPosts.length }}
                {{ filteredPosts.length === 1 ? 'artigo disponível' : 'artigos disponíveis' }}
              </p>
            </div>
          </div>

          <div
            v-if="paginatedPosts.length"
            class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            <article
              v-for="post in paginatedPosts"
              :key="post.slug"
              class="flex flex-col justify-between rounded-2xl border border-navy/60 bg-graphite/85 p-6 transition-colors hover:border-cyan-vibrant/60"
            >
              <div>
                <div class="flex items-center justify-between gap-2">
                  <span
                    class="rounded-md border border-cyan-vibrant/30 bg-petrol/50 px-2.5 py-1 font-mono text-xs text-turquoise"
                  >
                    {{ post.category }}
                  </span>
                  <span class="font-mono text-xs text-ice/55">
                    {{ post.readTime }}
                  </span>
                </div>

                <h3 class="mt-4 font-display text-xl font-bold leading-snug text-white">
                  <router-link
                    :to="`/blog/${post.slug}`"
                    class="transition-colors hover:text-cyan-vibrant focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-neon"
                  >
                    {{ post.title }}
                  </router-link>
                </h3>

                <p class="mt-3 font-sans text-sm leading-relaxed text-ice/75">
                  {{ post.excerpt }}
                </p>
              </div>

              <div class="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                <span class="font-sans text-xs text-ice/60">
                  {{ post.publishedAt }}
                </span>
                <router-link
                  :to="`/blog/${post.slug}`"
                  class="inline-flex min-h-9 items-center gap-1.5 font-sans text-xs font-semibold text-cyan-vibrant transition-colors hover:text-cyan-neon focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-neon"
                >
                  Ler artigo
                  <span aria-hidden="true">→</span>
                </router-link>
              </div>
            </article>
          </div>

          <!-- Estado Vazio -->
          <div
            v-else
            class="rounded-2xl border border-white/10 bg-graphite/60 p-10 text-center"
          >
            <p class="font-display text-lg font-bold text-white">
              Nenhum artigo encontrado
            </p>
            <p class="mt-2 font-sans text-sm text-ice/75">
              Não encontramos publicações para
              <span v-if="searchQuery">"{{ searchQuery }}"</span>
              <span v-if="searchQuery && selectedCategory !== 'Todos'"> na categoria </span>
              <span v-if="selectedCategory !== 'Todos'">{{ selectedCategory }}</span>.
            </p>
            <button
              type="button"
              class="mt-5 inline-flex min-h-11 cursor-pointer items-center justify-center rounded-xl bg-cyan-vibrant px-5 font-sans text-sm font-semibold text-deep-blue transition-colors hover:bg-cyan-neon focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-neon"
              @click="clearFilters"
            >
              Limpar filtros
            </button>
          </div>

          <!-- Paginação -->
          <nav
            v-if="totalPages > 1"
            class="mt-10 flex items-center justify-center gap-2"
            aria-label="Paginação de artigos"
          >
            <button
              type="button"
              :disabled="safePage === 1"
              class="min-h-10 cursor-pointer rounded-lg border border-navy/60 bg-graphite px-3.5 font-sans text-xs font-semibold text-ice transition-colors hover:border-cyan-vibrant hover:text-cyan-vibrant disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-neon"
              @click="goToPage(safePage - 1)"
            >
              Anterior
            </button>

            <button
              v-for="page in pageNumbers"
              :key="page"
              type="button"
              :aria-current="page === safePage ? 'page' : undefined"
              class="min-h-10 min-w-10 cursor-pointer rounded-lg px-3 font-mono text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-neon"
              :class="
                page === safePage
                  ? 'bg-cyan-vibrant text-deep-blue'
                  : 'border border-navy/60 bg-graphite text-ice/80 hover:border-cyan-vibrant hover:text-cyan-vibrant'
              "
              @click="goToPage(page)"
            >
              {{ page }}
            </button>

            <button
              type="button"
              :disabled="safePage === totalPages"
              class="min-h-10 cursor-pointer rounded-lg border border-navy/60 bg-graphite px-3.5 font-sans text-xs font-semibold text-ice transition-colors hover:border-cyan-vibrant hover:text-cyan-vibrant disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-neon"
              @click="goToPage(safePage + 1)"
            >
              Próxima
            </button>
          </nav>
        </section>

        <!-- CTA Final -->
        <section
          class="mt-16 flex flex-col items-center justify-between gap-5 rounded-2xl border border-sky-electric/30 bg-petrol/40 p-7 sm:flex-row sm:p-8"
          aria-labelledby="blog-cta-heading"
        >
          <div>
            <h2 id="blog-cta-heading" class="font-display text-xl font-bold text-white">
              Quer aprofundar algum tema com a nossa equipe técnica?
            </h2>
            <p class="mt-1 font-sans text-sm text-ice/75">
              Fale com a Kurae para discutir arquitetura, IA aplicada ou licenciamento.
            </p>
          </div>
          <router-link
            to="/contato?assunto=Conte%C3%BAdo%20e%20Diagn%C3%B3stico"
            class="inline-flex min-h-11 shrink-0 items-center justify-center rounded-xl bg-cyan-vibrant px-6 font-sans text-sm font-semibold text-deep-blue transition-colors hover:bg-cyan-neon focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-neon"
          >
            Fale conosco
          </router-link>
        </section>
      </div>
    </main>

    <SiteFooter />
  </div>
</template>
