<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import SiteHeader from '@/components/layout/SiteHeader.vue'
import SiteFooter from '@/components/layout/SiteFooter.vue'
import { blogPosts, getBlogPostBySlug } from '@/data/blog'

const route = useRoute()

const post = computed(() => {
  const slug = typeof route.params.slug === 'string' ? route.params.slug : ''
  return getBlogPostBySlug(slug)
})

const relatedPosts = computed(() => {
  if (!post.value) return []
  return blogPosts
    .filter((item) => item.slug !== post.value?.slug)
    .slice(0, 3)
})
</script>

<template>
  <div class="min-h-screen bg-deep-blue text-ice">
    <SiteHeader />

    <main id="conteudo-principal" class="py-14 sm:py-20">
      <div class="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <router-link
          to="/blog"
          class="inline-flex min-h-10 items-center gap-2 font-sans text-sm font-medium text-cyan-vibrant transition-colors hover:text-cyan-neon focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-neon"
        >
          <span aria-hidden="true">←</span>
          Voltar para o Blog
        </router-link>

        <article v-if="post" class="mt-8">
          <header class="border-b border-white/10 pb-8">
            <div class="flex flex-wrap items-center gap-3">
              <span
                class="rounded-md border border-cyan-vibrant/35 bg-petrol/50 px-2.5 py-1 font-mono text-xs text-turquoise"
              >
                {{ post.category }}
              </span>
              <span class="font-mono text-xs text-ice/60">
                {{ post.publishedAt }} · {{ post.readTime }}
              </span>
            </div>

            <h1 class="mt-4 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
              {{ post.title }}
            </h1>

            <p class="mt-4 font-sans text-base leading-relaxed text-ice/80 sm:text-lg">
              {{ post.excerpt }}
            </p>

            <p class="mt-5 font-sans text-xs text-ice/65">
              Por <strong class="text-ice">{{ post.author }}</strong>
            </p>
          </header>

          <div class="mt-8 space-y-6 font-sans text-base leading-relaxed text-ice/85">
            <p v-for="(paragraph, index) in post.content" :key="index">
              {{ paragraph }}
            </p>
          </div>

          <div class="mt-10 flex flex-wrap gap-2 border-t border-white/10 pt-6">
            <span
              v-for="tag in post.tags"
              :key="tag"
              class="rounded-md border border-navy/60 bg-graphite px-3 py-1 font-mono text-xs text-ice/80"
            >
              #{{ tag }}
            </span>
          </div>

          <section
            v-if="relatedPosts.length"
            class="mt-14 border-t border-white/10 pt-10"
            aria-labelledby="related-heading"
          >
            <h2 id="related-heading" class="font-display text-xl font-bold text-white">
              Continue lendo
            </h2>
            <div class="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <router-link
                v-for="item in relatedPosts"
                :key="item.slug"
                :to="`/blog/${item.slug}`"
                class="flex flex-col justify-between rounded-xl border border-navy/60 bg-graphite/80 p-4 transition-colors hover:border-cyan-vibrant/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-neon"
              >
                <div>
                  <span class="font-mono text-[11px] text-turquoise">{{ item.category }}</span>
                  <h3 class="mt-1.5 font-display text-sm font-bold leading-snug text-white">
                    {{ item.title }}
                  </h3>
                </div>
                <span class="mt-3 font-sans text-xs text-ice/60">{{ item.readTime }}</span>
              </router-link>
            </div>
          </section>
        </article>

        <section
          v-else
          class="mt-10 rounded-2xl border border-white/10 bg-graphite/70 p-10 text-center"
        >
          <h1 class="font-display text-2xl font-bold text-white">
            Artigo não encontrado
          </h1>
          <p class="mt-2 font-sans text-sm text-ice/75">
            O conteúdo que você tentou acessar não está disponível ou mudou de endereço.
          </p>
          <router-link
            to="/blog"
            class="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl bg-cyan-vibrant px-6 font-sans text-sm font-semibold text-deep-blue transition-colors hover:bg-cyan-neon"
          >
            Ver todos os artigos
          </router-link>
        </section>
      </div>
    </main>

    <SiteFooter />
  </div>
</template>
