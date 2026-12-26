<template>
    <footer class="mt-20 border z-10 border-t-[#33353F] border-l-transparent border-r-transparent text-white">
        <div class="container p-12 flex justify-between" data-aos="fade-up">
            <img src="/assets/icons/logo.png" alt="Farhan Abdul Ghani" class="h-20 w-auto">
            <p class="text-slate-600">{{ t("copyright", { year: currentYear }) }}</p>
        </div>
    </footer>
</template>

<script setup lang="ts">
import { useSectionT } from "@/composables/useSectionT";

const t = useSectionT("footerSection");
const currentYear = new Date().getFullYear();
</script>