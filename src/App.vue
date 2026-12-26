<template>
  <div class="relative bg-background text-foreground min-h-screen overflow-x-clip transition-colors duration-300">
    <a href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-full focus:bg-primary focus:text-white focus:font-semibold focus:shadow-lg focus:outline-none">
      Skip to main content
    </a>
    <!-- Subtle decorative grid & ambient gradient blobs -->
    <div class="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div class="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.04)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px]"></div>
      <div class="blob-parallax absolute -top-32 -left-24 h-96 w-96 rounded-full bg-primary/20 dark:bg-primary/15 blur-3xl animate-float-slow" style="--parallax-factor: 0.08;"></div>
      <div class="blob-parallax absolute top-1/3 -right-32 h-[28rem] w-[28rem] rounded-full bg-accent/20 dark:bg-accent/15 blur-3xl animate-float-slower" style="--parallax-factor: -0.06;"></div>
      <div class="blob-parallax absolute bottom-0 left-1/4 h-80 w-80 rounded-full bg-secondary/15 dark:bg-secondary/10 blur-3xl animate-pulse-soft" style="--parallax-factor: 0.05;"></div>
      <div class="blob-parallax absolute top-2/3 left-10 h-72 w-72 rounded-full bg-info/15 dark:bg-info/10 blur-3xl animate-float-slow" style="--parallax-factor: -0.04;"></div>
    </div>
    <Suspense>
      <template #default>
        <div class="relative z-10">
          <NavBar />
          <main id="main-content">
            <HeroSection />
            <ServiceSection />
            <AboutSection />
            <ExperienceAndSkillSection />
            <TechStackSection />
            <LatestProjectSection />
            <CertificateSection />
            <ContactSection />
          </main>
          <FooterSection />
          <BackToTop />
          <CommandPalette />
        </div>
      </template>
      <template #fallback>
        <div class="flex justify-center items-center min-h-screen">
          <LoadingSpinner />
        </div>
      </template>
    </Suspense>
  </div>
</template>

<script setup lang="ts">
import { defineAsyncComponent, onMounted, onUnmounted } from "vue";
import HeroSection from "./components/HeroSection.vue";
import ServiceSection from "./components/ServiceSection.vue";
import AboutSection from "./components/AboutSection.vue";
import ExperienceAndSkillSection from "./components/ExperienceAndSkillSection.vue";
import LatestProjectSection from "./components/LatestProjectSection.vue";
import CertificateSection from "./components/CertificateSection.vue";
import ContactSection from "./components/ContactSection.vue";
import FooterSection from "./components/FooterSection.vue";
import BackToTop from "./components/BackToTop.vue";
import CommandPalette from "./components/CommandPalette.vue";
import LoadingSpinner from "./components/LoadingSpinner.vue";
import TechStackSection from "./components/TechStackSection.vue";

const NavBar = defineAsyncComponent(() => import('@/components/NavBar.vue'));

let rafId: number | null = null;
const updateParallax = () => {
  if (rafId !== null) return;
  rafId = window.requestAnimationFrame(() => {
    document.documentElement.style.setProperty('--scroll-y', `${window.scrollY}px`);
    rafId = null;
  });
};

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  window.addEventListener('scroll', updateParallax, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener('scroll', updateParallax);
  if (rafId !== null) {
    window.cancelAnimationFrame(rafId);
  }
});
</script>
<style>
* {
  scrollbar-width: thin;
  scrollbar-color: var(--scrollbar-thumb) var(--scrollbar-track);
}
</style>