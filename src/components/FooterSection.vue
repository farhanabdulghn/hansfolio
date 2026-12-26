<template>
    <footer class="mt-20 border-t border-surface-border z-10 text-foreground">
        <div class="container mx-auto p-8 sm:p-12 flex flex-col sm:flex-row items-center justify-between gap-6" data-aos="fade-up">
            <div class="flex flex-col sm:flex-row items-center gap-4">
                <img src="/assets/icons/logo.png" alt="Farhan Abdul Ghani" class="h-16 w-auto">
                <p class="text-foreground-muted text-sm">{{ t("copyright", { year: currentYear }) }}</p>
            </div>
            <div class="flex items-center gap-3">
                <a v-for="social in socials" :key="social.label" :href="social.url" target="_blank" rel="noopener noreferrer"
                    :aria-label="social.label" :title="social.label"
                    class="h-9 w-9 rounded-full bg-surface/70 border border-surface-border flex items-center justify-center text-foreground-muted hover:text-primary hover:border-primary/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                    <svg v-if="social.icon === 'github'" viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4" aria-hidden="true">
                        <path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.09.68-.22.68-.48 0-.24-.01-.87-.01-1.7-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03A9.6 9.6 0 0 1 12 6.8c.85 0 1.7.11 2.5.33 1.9-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85 0 1.34-.01 2.42-.01 2.75 0 .27.18.58.69.48A10.01 10.01 0 0 0 22 12c0-5.52-4.48-10-10-10Z" />
                    </svg>
                    <svg v-else-if="social.icon === 'linkedin'" viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4" aria-hidden="true">
                        <path d="M4.98 3.5C4.98 4.88 3.9 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5ZM.24 8.25h4.48V23H.24V8.25ZM8.13 8.25h4.29v2.01h.06c.6-1.1 2.06-2.26 4.24-2.26 4.53 0 5.37 2.87 5.37 6.61V23h-4.48v-6.7c0-1.6-.03-3.66-2.28-3.66-2.28 0-2.63 1.72-2.63 3.55V23H8.13V8.25Z" />
                    </svg>
                    <svg v-else-if="social.icon === 'google-developers'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="w-4 h-4" aria-hidden="true">
                        <rect x="3" y="4" width="18" height="16" rx="2" />
                        <path d="m7 9 3 3-3 3M13 15h4" />
                    </svg>
                    <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="w-4 h-4" aria-hidden="true">
                        <rect x="3" y="5" width="18" height="14" rx="2" />
                        <path d="m3 7 9 6 9-6" />
                    </svg>
                </a>
            </div>
        </div>
    </footer>
</template>

<script setup lang="ts">
import { useSectionT } from "@/composables/useSectionT";

const t = useSectionT("footerSection");
const currentYear = new Date().getFullYear();

const socials = [
    { label: 'GitHub', icon: 'github', url: 'https://github.com/farhanabdulghn' },
    { label: 'LinkedIn', icon: 'linkedin', url: 'https://www.linkedin.com/in/farhanabdulghn/' },
    { label: 'Google Dev', icon: 'google-developers', url: 'https://g.dev/farhanabdulghn' },
    { label: 'Email', icon: 'email', url: 'https://mail.google.com/mail/?view=cm&fs=1&to=abgfarhan18@gmail.com' },
];
</script>