<template>
    <footer class="mt-20 border-t border-surface-border z-10 text-foreground">
        <div class="container mx-auto p-8 sm:p-12 flex flex-col sm:flex-row items-center justify-between gap-6" data-aos="fade-up">
            <div class="flex flex-col sm:flex-row items-center gap-4">
                <img src="/assets/icons/logo.png" alt="Farhan Abdul Ghani" width="512" height="512" class="h-16 w-auto">
                <p class="text-foreground-muted text-sm">{{ t("copyright", { year: currentYear }) }}</p>
            </div>
            <div class="flex items-center gap-3">
                <a v-for="social in socials" :key="social.id" :href="social.url" target="_blank" rel="noopener noreferrer"
                    :aria-label="social.label" :title="social.label"
                    class="h-9 w-9 rounded-full bg-surface/70 border border-surface-border flex items-center justify-center text-foreground-muted hover:text-primary hover:border-primary/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                    <SocialIcon :icon="social.id" />
                </a>
            </div>
        </div>
    </footer>
</template>

<script setup lang="ts">
import { useSectionT } from "@/composables/useSectionT";
import { footerSocials } from "@/data/socials";
import SocialIcon from "./SocialIcon.vue";

const t = useSectionT("footerSection");
const currentYear = new Date().getFullYear();

const socials = footerSocials;
</script>