<script setup lang="ts">
import SiteHeader from '@/components/layout/SiteHeader.vue'
import HeroSection from '@/components/landing/HeroSection.vue'
import KuraAiSection from '@/components/landing/KuraAiSection.vue'
import LandingAbout from '@/components/landing/LandingAbout.vue'
import ServicesSection from '@/components/landing/ServicesSection.vue'
import VitalisHighlight from '@/components/landing/VitalisHighlight.vue'
import ProjectsSection from '@/components/landing/ProjectsSection.vue'
import TechStack from '@/components/landing/TechStack.vue'
import ContactForm from '@/components/landing/ContactForm.vue'
import SiteFooter from '@/components/layout/SiteFooter.vue'
</script>

<template>
  <div class="min-h-screen bg-deep-blue text-ice">
    <SiteHeader />

    <main id="conteudo-principal">
      <HeroSection />
      <KuraAiSection />
      <LandingAbout />
      <ServicesSection />
      <VitalisHighlight />
      <ProjectsSection />
      <TechStack />
      <ContactForm />
    </main>

    <SiteFooter />
  </div>
</template>
