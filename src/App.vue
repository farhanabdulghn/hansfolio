<template>
  <div class="relative bg-background min-h-screen overflow-x-clip">
    <!-- Subtle decorative grid & ambient gradient blobs -->
    <div class="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div class="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px]"></div>
      <div class="absolute -top-32 -left-24 h-96 w-96 rounded-full bg-primary/15 blur-3xl animate-float-slow"></div>
      <div class="absolute top-1/3 -right-32 h-[28rem] w-[28rem] rounded-full bg-accent/15 blur-3xl animate-float-slower"></div>
      <div class="absolute bottom-0 left-1/4 h-80 w-80 rounded-full bg-secondary/10 blur-3xl animate-pulse-soft"></div>
    </div>
    <Suspense>
      <template #default>
        <div class="relative z-10">
          <NavBar />
          <HeroSection />
          <ServiceSection />
          <AboutSection />
          <ExperienceAndSkillSection />
          <TechStackSection />
          <LatestProjectSection />
          <CertificateSection />
          <ContactSection />
          <FooterSection />
          <BackToTop />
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
import { defineAsyncComponent } from "vue";
import HeroSection from "./components/HeroSection.vue";
import ServiceSection from "./components/ServiceSection.vue";
import AboutSection from "./components/AboutSection.vue";
import ExperienceAndSkillSection from "./components/ExperienceAndSkillSection.vue";
import LatestProjectSection from "./components/LatestProjectSection.vue";
import CertificateSection from "./components/CertificateSection.vue";
import ContactSection from "./components/ContactSection.vue";
import FooterSection from "./components/FooterSection.vue";
import BackToTop from "./components/BackToTop.vue";
import LoadingSpinner from "./components/LoadingSpinner.vue";
import TechStackSection from "./components/TechStackSection.vue";

const NavBar = defineAsyncComponent(() => import('@/components/NavBar.vue'));

</script>
<style>
* {
  scrollbar-width: thin;
  scrollbar-color: #111827 #f1f1f1;
}
</style>