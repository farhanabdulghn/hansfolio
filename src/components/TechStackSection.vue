<template>
    <section class="text-foreground mt-20 scroll-mt-24" id="currently-learning">
        <div class="px-4 xl:pl-16" data-aos="fade-down">
            <p class="text-xs font-semibold uppercase tracking-[0.22em] text-primary mb-2">{{ t("kicker") }}</p>
            <h2 class="text-4xl font-bold text-foreground mb-2">{{ t("title") }}</h2>
            <p class="text-foreground-muted mb-8 max-w-2xl">{{ t("subtitle") }}</p>
        </div>
        <div
            class="relative overflow-hidden py-2 mask-[linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <ul class="marquee-track flex w-max gap-4 animate-marquee hover:[animation-play-state:paused]">
                <li v-for="tech in techs" :key="tech.slug"
                    class="glass-card flex items-center gap-3 rounded-xl px-5 py-3 transition duration-200 hover:border-primary hover:shadow-primary/25 hover:scale-[1.03] shrink-0">
                    <span class="w-5 h-5 shrink-0 flex items-center justify-center" :style="{ color: tech.color }"
                        aria-hidden="true">
                        <TechIcon :slug="tech.slug" />
                    </span>
                    <span class="text-sm font-medium text-foreground whitespace-nowrap">{{ tech.name }}</span>
                </li>
                <li v-for="tech in techs" :key="`${tech.slug}-dup`" aria-hidden="true"
                    class="glass-card flex items-center gap-3 rounded-xl px-5 py-3 transition duration-200 hover:border-primary hover:shadow-primary/25 hover:scale-[1.03] shrink-0">
                    <span class="w-5 h-5 shrink-0 flex items-center justify-center" :style="{ color: tech.color }"
                        aria-hidden="true">
                        <TechIcon :slug="tech.slug" />
                    </span>
                    <span class="text-sm font-medium text-foreground whitespace-nowrap">{{ tech.name }}</span>
                </li>
            </ul>
        </div>
    </section>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useSectionT } from "@/composables/useSectionT";
import TechIcon from "./TechIcon.vue";

const t = useSectionT("techStackSection");

interface Tech {
    slug: string;
    name: string;
    color: string;
}

const techs = ref<Tech[]>([
    { slug: "typescript", name: "TypeScript", color: "#3178C6" },
    { slug: "golang", name: "Golang", color: "#00ADD8" },
    { slug: "docker", name: "Docker", color: "#2496ED" },
    { slug: "graphql", name: "GraphQL", color: "#E10098" },
    { slug: "githubActions", name: "CI/CD (GitHub Actions)", color: "#6E7681" },
    { slug: "claudeCode", name: "Claude Code / AI-Assisted Dev", color: "#F97316" },
]);
</script>
