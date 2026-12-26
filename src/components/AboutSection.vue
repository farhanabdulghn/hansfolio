<template>
    <section class="text-foreground mt-24 sm:mt-28 scroll-mt-24" id="about">
        <div class="px-4 xl:pl-16 mb-2" data-aos="fade-down">
            <p class="text-xs font-semibold uppercase tracking-[0.22em] text-foreground-muted">{{ t("kicker") }}</p>
        </div>
        <div class="md:grid md:grid-cols-2 gap-8 items-center py-8 px-4 xl:gap-16 sm:py-12 xl:px-16 z-1">
            <div data-aos="flip-right">
                <h2 class="text-4xl sm:text-5xl font-bold tracking-tight text-foreground text-left mb-8">{{ t("titleEdu") }}</h2>
                <div class="space-y-8 py-8">
                    <div v-for="education in educations" :key="education.school"
                        class="glass-card flex items-center md:w-[85%] w-full p-5 rounded-2xl">
                        <div class="w-1/4">
                            <PhGraduationCap class="w-14 h-14 text-foreground" weight="light" aria-hidden="true" />
                        </div>
                        <div class="w-3/4 pl-4">
                            <h3
                                class="text-xl font-semibold uppercase tracking-wide text-foreground">
                                {{ education.school }}
                            </h3>
                            <p class="text-foreground">{{ getLocalizedText(education.title) }}</p>
                            <p class="text-foreground-muted">{{ getLocalizedText(education.years) }}</p>
                        </div>
                    </div>
                </div>
            </div>
            <div class="mt-4 md:mt-0 text-left flex flex-col z-10 h-full" data-aos="flip-right">
                <h2 class="text-4xl sm:text-5xl font-bold tracking-tight text-foreground md:text-left text-left mb-4">{{ t("titleAbout[0]") }}
                    <span class="text-foreground">{{
                        t("titleAbout[1]") }}</span>
                    {{ t("titleAbout[2]") }}
                </h2>
                <p class="text-base lg:text-lg mt-8 py-8 text-foreground-muted">
                    {{ t('desc') }}
                </p>
                <div class="flex justify-center md:justify-start items-center pt-8">
                    <div ref="statsRef" class="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 w-full">
                        <div v-for="(stat, index) in stats" :key="stat.labelKey"
                            class="glass-card text-center rounded-xl p-3 sm:p-4">
                            <h3 class="text-foreground font-bold text-2xl sm:text-3xl tracking-tight">
                                {{ stat.prefix }}{{ displayedValues[index] }}
                            </h3>
                            <p class="text-xs sm:text-sm text-foreground-muted mt-0.5">{{ t(stat.labelKey) }}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useI18n } from 'vue-i18n';
import { PhGraduationCap } from '@phosphor-icons/vue';
import { useSectionT } from '@/composables/useSectionT';
import { projectsData } from '@/data/projects';
import { experiencesData } from '@/data/experiences';
import { certificatesData } from '@/data/certificates';
import { profileData } from '@/data/profile';
import { educationData, type EducationItem } from '@/data/education';

const t = useSectionT('aboutSection');
const { locale } = useI18n();

const getLocalizedText = (field: { en: string; id: string }): string =>
    locale.value === 'id' ? field.id || field.en : field.en;

interface Stat { target: number; labelKey: string; prefix?: string; }

const startDate = new Date(profileData.careerStartYear, profileData.careerStartMonthIndex);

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

const educations = ref<EducationItem[]>(educationData);

const stats = computed<Stat[]>(() => [
    { target: projectsData.length, labelKey: 'stats.projects' },
    { target: experiencesData.length, labelKey: 'stats.companies' },
    { target: certificatesData.length, labelKey: 'stats.certificates' },
    { target: yearsExperience.value, labelKey: 'stats.yearsExperience', prefix: '+' },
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