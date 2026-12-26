<template>
    <section class="text-foreground mt-20" id="currently-learning">
        <div class="px-4 xl:pl-16">
            <h2 class="text-4xl font-bold text-foreground mb-2" data-aos="fade-down">{{ t("title") }}</h2>
            <p class="text-foreground-muted mb-8 max-w-2xl" data-aos="fade-up" data-aos-delay="100">{{ t("subtitle") }}</p>
        </div>
        <div class="relative overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <ul class="marquee-track flex w-max gap-4 animate-marquee hover:[animation-play-state:paused]">
                <li v-for="(tech, index) in techs" :key="tech.slug"
                    class="glass-card flex items-center gap-3 rounded-xl px-5 py-3 transition duration-200 hover:border-primary hover:shadow-primary/25 hover:scale-[1.03] shrink-0">
                    <span class="w-2.5 h-2.5 rounded-full shrink-0 animate-pulse-soft"
                        :class="index % 3 === 0 ? 'bg-linear-to-br from-primary to-secondary' : index % 3 === 1 ? 'bg-linear-to-br from-info to-accent' : 'bg-linear-to-br from-success to-info'"></span>
                    <span class="text-sm font-medium text-foreground whitespace-nowrap">{{ tech.name }}</span>
                </li>
                <li v-for="(tech, index) in techs" :key="`${tech.slug}-dup`" aria-hidden="true"
                    class="glass-card flex items-center gap-3 rounded-xl px-5 py-3 transition duration-200 hover:border-primary hover:shadow-primary/25 hover:scale-[1.03] shrink-0">
                    <span class="w-2.5 h-2.5 rounded-full shrink-0 animate-pulse-soft"
                        :class="index % 3 === 0 ? 'bg-linear-to-br from-primary to-secondary' : index % 3 === 1 ? 'bg-linear-to-br from-info to-accent' : 'bg-linear-to-br from-success to-info'"></span>
                    <span class="text-sm font-medium text-foreground whitespace-nowrap">{{ tech.name }}</span>
                </li>
            </ul>
        </div>
    </section>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useSectionT } from "@/composables/useSectionT";

const t = useSectionT("techStackSection");

interface Tech {
    slug: string;
    name: string;
}

const techs = ref<Tech[]>([
    { slug: "typescript", name: "TypeScript" },
    { slug: "golang", name: "Golang" },
    { slug: "docker", name: "Docker" },
    { slug: "graphql", name: "GraphQL" },
    { slug: "githubActions", name: "CI/CD (GitHub Actions)" },
    { slug: "claudeCode", name: "Claude Code / AI-Assisted Dev" },
]);
</script>