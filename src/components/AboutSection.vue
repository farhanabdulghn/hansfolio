<template>
    <section class="text-foreground mt-20 scroll-mt-24" id="about">
        <div class="absolute z-0 top-372 inset-x-0 h-64 flex items-start pointer-events-none">
            <div class="h-24 w-64 bg-linear-to-br from-primary via-secondary blur-2xl to-accent-800 opacity-20"></div>
        </div>
        <div class="px-4 xl:pl-16 mb-2" data-aos="fade-down">
            <p class="text-xs font-semibold uppercase tracking-[0.22em] text-primary">{{ t("kicker") }}</p>
        </div>
        <div class="md:grid md:grid-cols-2 gap-8 items-center py-8 px-4 xl:gap-16 sm:py-16 xl:px-16 z-1">
            <div data-aos="flip-right">
                <h2 class="text-4xl font-bold text-foreground text-left mb-8">{{ t("titleEdu") }}</h2>
                <div class="space-y-8 py-8">
                    <div v-for="(education, index) in educations" :key="education.school"
                        class="glass-card flex items-center md:w-[80%] w-full p-5 rounded-xl">
                        <div class="w-1/4">
                            <PhGraduationCap class="w-14 h-14 text-primary" weight="duotone" aria-hidden="true" />
                        </div>
                        <div class="w-3/4 pl-4">
                            <h3
                                class="text-2xl font-semibold uppercase text-transparent bg-clip-text bg-linear-to-r from-primary to-secondary lg:text-xl">
                                {{ education.school }}
                            </h3>
                            <p class="text-foreground">{{ t(`educations[${index}].title`) }}</p>
                            <p class="text-foreground-muted">{{ t(`educations[${index}].years`) }}</p>
                        </div>
                    </div>
                </div>
            </div>
            <div class="mt-4 md:mt-0 text-left flex flex-col z-10 h-full" data-aos="flip-right">
                <h2 class="text-4xl font-bold text-foreground md:text-center text-left mb-4">{{ t("titleAbout[0]") }}
                    <span class="text-transparent bg-clip-text bg-linear-to-r from-primary to-secondary">{{
                        t("titleAbout[1]") }}</span>
                    {{ t("titleAbout[2]") }}
                </h2>
                <p class="text-base lg:text-lg mt-8 py-8 text-foreground-muted">
                    {{ t('desc') }}
                </p>
                <div class="flex justify-center items-center pt-8">
                    <div ref="statsRef" class="grid grid-cols-3 gap-4 max-w-lg">
                        <div v-for="(stat, index) in stats" :key="stat.labelKey"
                            class="glass-card text-center rounded-xl p-3">
                            <h3 class="text-foreground font-bold text-xl sm:text-2xl lg:text-3xl">
                                +{{ displayedValues[index] }}
                            </h3>
                            <p class="text-sm sm:text-base text-foreground-muted">{{ t(stat.labelKey) }}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { PhGraduationCap } from '@phosphor-icons/vue';
import { useSectionT } from '@/composables/useSectionT';

const t = useSectionT('aboutSection');

interface Education { school: string; }
interface Stat { target: number; labelKey: string; }

const startDate = new Date(2022, 8);

const yearsExperience = computed(() => {
    const now = new Date();
    let years = now.getFullYear() - startDate.getFullYear();

    const hasNotPassed =
        now.getMonth() < startDate.getMonth() ||
        (now.getMonth() === startDate.getMonth() &&
            now.getDate() < startDate.getDate());

    if (hasNotPassed) years--;

    return years;
});

const educations = ref<Education[]>([
    { school: 'Politeknik LP3I' },
])

const stats = ref<Stat[]>([
    { target: 5, labelKey: 'stats.happyClients' },
    { target: 25, labelKey: 'stats.projects' },
    { target: yearsExperience.value, labelKey: 'stats.yearsExperience' },
]);

const displayedValues = ref<number[]>(stats.value.map(() => 0));
const hasAnimated = ref(false);
const statsRef = ref<HTMLElement | null>(null);
let statsObserver: IntersectionObserver | null = null;

const animateCountUp = () => {
    if (hasAnimated.value) return;
    hasAnimated.value = true;

    const duration = 1500;
    const startTime = performance.now();

    const step = (now: number) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);

        displayedValues.value = stats.value.map((stat) =>
            Math.round(stat.target * eased)
        );

        if (progress < 1) {
            requestAnimationFrame(step);
        }
    };

    requestAnimationFrame(step);
};

onMounted(() => {
    if (!statsRef.value) return;

    statsObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    animateCountUp();
                }
            });
        },
        { threshold: 0.3 }
    );

    statsObserver.observe(statsRef.value);
});

onUnmounted(() => {
    statsObserver?.disconnect();
});
</script>