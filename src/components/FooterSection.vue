<template>
    <footer class="mt-20 border-t border-surface-border z-10 text-foreground">
        <div class="container mx-auto p-12 flex flex-col sm:flex-row items-center justify-between gap-4" data-aos="fade-up">
            <img src="/assets/icons/logo.png" alt="Farhan Abdul Ghani" class="h-20 w-auto">
            <p class="text-foreground-muted text-sm">{{ t("copyright", { year: currentYear }) }}</p>
        </div>
    </footer>
</template>

<script setup lang="ts">
import { useSectionT } from "@/composables/useSectionT";

const t = useSectionT("footerSection");
const currentYear = new Date().getFullYear();
</script>