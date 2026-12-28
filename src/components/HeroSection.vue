<template>
    <section class="spotlight-surface relative w-full overflow-x-clip" @mousemove="onHeroMove">
        <div class="spotlight-glow" aria-hidden="true"></div>
        <div class="w-full px-5 sm:px-8 md:px-12 lg:px-8 max-w-5xl lg:max-w-7xl mx-auto relative">
            <div
                class="grid lg:grid-cols-2 gap-10 xl:gap-14 relative pt-24 lg:max-w-none max-w-2xl md:max-w-3xl mx-auto">
                <div class="lg:py-6">
                    <div class="text-center lg:text-left hero-enter">
                        <div class="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2.5 mb-4">
                            <span
                                class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/25">
                                <span class="relative flex h-2 w-2" aria-hidden="true">
                                    <span
                                        class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                    <span class="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                                </span>
                                {{ t("status") }}
                            </span>
                            <span class="inline-flex items-center gap-1.5 text-xs font-medium text-foreground-muted">
                                <transition name="role-fade" mode="out-in">
                                    <span :key="currentRole" class="text-foreground">{{ currentRole }}</span>
                                </transition>
                                <span aria-hidden="true">&bull;</span>
                                <span>{{ t("since") }}</span>
                            </span>
                        </div>
                        <h1
                            class="pt-2 text-foreground font-bold tracking-tight leading-[1.05] text-5xl md:text-6xl lg:text-7xl inline-flex items-center gap-3 flex-wrap justify-center lg:justify-start">
                            <span>{{ t("hi") }} <span class="text-foreground">Farhan</span></span>
                            <PhHandWaving class="w-9 h-9 md:w-11 md:h-11 text-primary inline-block shrink-0"
                                weight="duotone" aria-hidden="true" />
                        </h1>
                    </div>
                    <p
                        class="text-foreground-muted pt-8 text-center lg:text-left mx-auto max-w-xl hero-enter hero-enter-delay-1">
                        {{ t("desc") }}
                    </p>
                    <div
                        class="relative z-20 flex items-center gap-3 pt-9 flex-col sm:flex-row sm:w-max sm:mx-auto lg:mx-0 hero-enter hero-enter-delay-2">
                        <button type="button"
                            class="btn-shine px-6 md:px-7 py-3 rounded-full relative group w-full sm:w-max flex justify-center cursor-pointer transition-transform duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                            :style="magneticStyle" @click="scrollToContact" @mousemove="onMagneticMove"
                            @mouseleave="onMagneticLeave">
                            <span
                                class="absolute inset-0 rounded-full group-hover:opacity-90 origin-center transition-all ease-in-out bg-foreground"></span>
                            <span class="relative flex items-center justify-center font-medium text-background">{{
                                t("actions.hireMe") }}</span>
                        </button>
                        <div class="relative" @mouseenter="showMenu = true" @mouseleave="showMenu = false">
                            <button
                                class="border border-surface-border px-6 md:px-7 py-3 rounded-full relative group w-full sm:w-max flex justify-center transition hover:border-foreground/40 hover:bg-surface-hover cursor-pointer">
                                <div class="flex items-center">
                                    <PhDownloadSimple
                                        class="download-icon w-5 h-5 text-foreground transition-transform duration-300 group-hover:translate-y-0.5"
                                        weight="bold" aria-hidden="true" />
                                    <span class="pl-2 font-medium text-foreground">{{ t("actions.downloadResume")
                                        }}</span>
                                </div>
                            </button>
                            <transition enter-active-class="transition ease-out duration-150"
                                enter-from-class="opacity-0 -translate-y-1" enter-to-class="opacity-100 translate-y-0"
                                leave-active-class="transition ease-in duration-100"
                                leave-from-class="opacity-100 translate-y-0" leave-to-class="opacity-0 -translate-y-1">
                                <div v-if="showMenu"
                                    class="absolute top-12 left-0 w-max rounded-xl bg-surface/95 backdrop-blur-xl border border-surface-border shadow-lg shadow-primary/10 overflow-hidden z-50">
                                    <button @click="openResumePreview"
                                        class="block px-4 py-2.5 w-full text-left text-foreground text-sm transition hover:bg-surface-hover cursor-pointer">
                                        {{ t("actions.previewCv") }}
                                    </button>
                                    <button @click="downloadResume"
                                        class="block px-4 py-2.5 w-full text-left text-foreground text-sm transition hover:bg-surface-hover cursor-pointer">
                                        {{ t("actions.downloadCv") }}
                                    </button>
                                    <button @click="downloadPortfolio"
                                        class="block px-4 py-2.5 w-full text-left text-foreground text-sm transition hover:bg-surface-hover cursor-pointer">
                                        {{ t("actions.downloadPortfolio") }}
                                    </button>
                                </div>
                            </transition>
                        </div>
                    </div>
                    <!-- Profile meta strip (rendered only when fields are filled beyond TBD) -->
                    <div v-if="profileMetaItems.length"
                        class="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-1 text-xs text-foreground-muted hero-enter hero-enter-delay-3">
                        <span v-for="meta in profileMetaItems" :key="meta">{{ meta }}</span>
                    </div>
                    <!-- Social strip -->
                    <div
                        class="pt-7 flex items-center justify-center lg:justify-start gap-3 hero-enter hero-enter-delay-3">
                        <span class="text-xs font-medium text-foreground-muted uppercase tracking-wider mr-1">{{
                            t("socialLabel") }}</span>
                        <a v-for="social in heroSocials" :key="social.label" :href="social.url" target="_blank"
                            rel="noopener noreferrer" :aria-label="social.label" :title="social.label"
                            class="h-9 w-9 rounded-full glass-card flex items-center justify-center text-foreground-muted hover:text-primary hover:border-primary/50 hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                            <SocialIcon :icon="social.id" class="w-4 h-4" />
                        </a>
                    </div>
                </div>
                <div class="lg:h-full md:flex hero-enter hero-enter-delay-3">
                    <div
                        class="flex w-full h-80 min-h-80 sm:h-96 sm:min-h-96 lg:min-h-[none] lg:w-full lg:h-full items-center relative">
                        <div
                            class="absolute h-full z-10 p-1.5 -translate-y-1/2 top-1/2 lg:right-3 md:right-40 sm:right-16 rounded-full border border-surface-border bg-surface shadow-sm aspect-square">
                            <img src="/assets/images/top_picture.webp" alt="Farhan Abdul Ghani" width="500" height="500"
                                fetchpriority="high" decoding="async" class="w-full h-full rounded-full object-cover">
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <!-- Selected Work preview strip -->
        <div class="w-full max-w-5xl lg:max-w-7xl mx-auto px-5 sm:px-8 md:px-12 lg:px-8 mt-12 sm:mt-16"
            data-aos="fade-up">
            <div class="flex items-center justify-between gap-4 mb-4">
                <p class="text-xs font-semibold uppercase tracking-[0.22em] text-foreground-muted">
                    {{ t("selectedWork") }}
                </p>
                <a href="#projects"
                    class="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded">
                    <span>{{ t("viewAllProjects") }}</span>
                    <PhArrowRight class="w-3.5 h-3.5" weight="bold" aria-hidden="true" />
                </a>
            </div>
            <div
                class="flex overflow-x-auto snap-x snap-mandatory gap-3 pb-2 -mx-5 px-5 sm:mx-0 sm:px-0 sm:pb-0 sm:overflow-visible sm:grid sm:grid-cols-3 sm:gap-4">
                <button v-for="project in selectedWorkProjects" :key="project.slug" type="button"
                    class="min-w-60 shrink-0 snap-start sm:min-w-0 group flex items-center gap-3.5 p-3 rounded-2xl border border-surface-border bg-surface/70 hover:border-foreground/30 transition-all text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    @click="openSelectedProject(project.slug)">
                    <img :src="project.image" :srcset="getProjectImageSrcset(project.image)" sizes="64px"
                        :alt="project.title" loading="lazy" decoding="async"
                        class="w-16 h-12 rounded-lg object-cover shrink-0 bg-surface-hover transition-transform duration-300 group-hover:scale-105" />
                    <div class="min-w-0 flex-1">
                        <p
                            class="text-sm font-semibold text-foreground truncate group-hover:text-primary transition-colors">
                            {{ project.title }}
                        </p>
                        <p class="text-xs text-foreground-muted truncate">
                            {{ project.category }} &bull; {{ project.year }}
                        </p>
                    </div>
                </button>
            </div>
        </div>
        <!-- Worked-with logo strip -->
        <div class="w-full max-w-5xl lg:max-w-7xl mx-auto px-5 sm:px-8 md:px-12 lg:px-8 mt-12 sm:mt-16 pb-14"
            data-aos="fade-up">
            <p class="text-center text-xs font-semibold uppercase tracking-[0.22em] text-foreground-muted mb-5">
                {{ t("workedWith") }}
            </p>
            <div
                class="relative overflow-hidden py-1 mask-[linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
                <ul
                    class="marquee-track flex w-max items-center gap-12 sm:gap-16 animate-marquee hover:[animation-play-state:paused]">
                    <li v-for="company in companyLogos" :key="company.name" class="shrink-0 flex items-center">
                        <img :src="company.src" :alt="company.name" loading="lazy"
                            class="h-8 w-auto opacity-50 grayscale hover:opacity-90 hover:grayscale-0 transition duration-300 dark:opacity-40">
                    </li>
                    <li v-for="company in companyLogos" :key="`${company.name}-dup`" aria-hidden="true"
                        class="shrink-0 flex items-center">
                        <img :src="company.src" alt="" loading="lazy" aria-hidden="true"
                            class="h-8 w-auto opacity-50 grayscale hover:opacity-90 hover:grayscale-0 transition duration-300 dark:opacity-40">
                    </li>
                </ul>
            </div>
        </div>
    </section>

    <transition enter-active-class="transition ease-out duration-200" enter-from-class="opacity-0"
        enter-to-class="opacity-100" leave-active-class="transition ease-in duration-150" leave-from-class="opacity-100"
        leave-to-class="opacity-0">
        <div v-if="showModal" role="dialog" aria-modal="true" :aria-label="t('modal.title')" @click.self="closeModal"
            class="fixed inset-0 bg-overlay/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <transition enter-active-class="transition ease-out duration-200" enter-from-class="opacity-0 scale-95"
                enter-to-class="opacity-100 scale-100" leave-active-class="transition ease-in duration-150"
                leave-from-class="opacity-100 scale-100" leave-to-class="opacity-0 scale-95">
                <div v-if="showModal" ref="modalPanelRef"
                    class="relative bg-surface/95 backdrop-blur-xl border border-surface-border rounded-xl shadow-2xl shadow-primary/15 p-6 w-11/12 max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl overflow-y-auto">
                    <button @click="closeModal" :aria-label="t('modal.cancel')"
                        class="absolute top-4 right-4 text-foreground-muted hover:text-foreground transition cursor-pointer rounded-full p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                        <PhX class="w-5 h-5" weight="bold" aria-hidden="true" />
                    </button>

                    <h2 class="text-lg font-semibold mb-2 text-center text-foreground">{{ t("modal.title") }}</h2>
                    <p class="text-foreground-muted text-sm mb-6 text-center">{{ t("modal.subtitle") }}</p>

                    <div class="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:justify-center">
                        <button v-for="(format, index) in fileFormats" :key="index"
                            @click="downloadPortfolioFile(format)" :class="getButtonClass(format)"
                            class="px-4 py-3 rounded-xl bg-surface-hover border border-surface-border text-sm font-semibold transition duration-200 hover:scale-[1.02] text-center cursor-pointer">
                            {{ t("actions.downloadFormat", { format: format.toUpperCase() }) }}
                        </button>
                    </div>
                    <button @click="closeModal"
                        class="mt-6 px-4 py-2.5 rounded-full border border-surface-border text-foreground text-sm transition hover:border-primary hover:text-primary w-full cursor-pointer">
                        {{ t("modal.cancel") }}
                    </button>
                </div>
            </transition>
        </div>
    </transition>

    <transition enter-active-class="transition ease-out duration-200" enter-from-class="opacity-0"
        enter-to-class="opacity-100" leave-active-class="transition ease-in duration-150" leave-from-class="opacity-100"
        leave-to-class="opacity-0">
        <div v-if="showResumePreview" role="dialog" aria-modal="true" :aria-label="t('resumePreview.title')"
            @click.self="closeResumePreview"
            class="fixed inset-0 bg-overlay/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <transition enter-active-class="transition ease-out duration-200" enter-from-class="opacity-0 scale-95"
                enter-to-class="opacity-100 scale-100" leave-active-class="transition ease-in duration-150"
                leave-from-class="opacity-100 scale-100" leave-to-class="opacity-0 scale-95">
                <div v-if="showResumePreview" ref="resumePanelRef"
                    class="relative bg-surface/95 backdrop-blur-xl border border-surface-border rounded-xl shadow-2xl shadow-primary/15 p-4 sm:p-6 w-11/12 max-w-3xl">
                    <button @click="closeResumePreview" :aria-label="t('modal.cancel')"
                        class="absolute top-3 right-3 text-foreground-muted hover:text-foreground transition z-10 cursor-pointer rounded-full p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                        <PhX class="w-5 h-5" weight="bold" aria-hidden="true" />
                    </button>
                    <div class="flex items-center justify-center gap-3 mb-4">
                        <h2 class="text-lg font-semibold text-foreground">{{ t("resumePreview.title") }}</h2>
                        <a :href="resumePageUrl" target="_blank" rel="noopener noreferrer"
                            :title="t('resumePreview.openLinkTitle')"
                            class="flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-full border border-primary text-primary hover:bg-primary hover:text-white transition">
                            <PhArrowSquareOut class="w-3.5 h-3.5" weight="bold" aria-hidden="true" />
                            {{ t("resumePreview.openLink") }}
                        </a>
                    </div>
                    <div class="w-full rounded-lg overflow-hidden border border-surface-border bg-surface min-h-[400px]">
                        <p v-if="resumePreviewLoading" class="py-24 text-center text-sm text-foreground-muted">
                            {{ t("resumePreview.loading") }}
                        </p>
                        <iframe v-else-if="resumePreviewUrl" :src="resumePreviewUrl"
                            :title="t('resumePreview.title')" width="100%" height="600"
                            allowfullscreen class="block border-0"></iframe>
                    </div>
                </div>
            </transition>
        </div>
    </transition>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { PhArrowRight, PhArrowSquareOut, PhDownloadSimple, PhHandWaving, PhX } from '@phosphor-icons/vue';
import { useSectionT } from '@/composables/useSectionT';
import { useFocusTrap } from '@/composables/useFocusTrap';
import { heroSocials } from '@/data/socials';
import { getProjectImageSrcset, projectsData } from '@/data/projects';
import { isProfileFieldFilled, profileData } from '@/data/profile';
import SocialIcon from './SocialIcon.vue';

type FileFormat = 'pdf' | 'svg' | 'pptx' | 'jpg' | 'png';
type LangCode = 'en' | 'id';

const { locale, tm, rt } = useI18n();
const t = useSectionT('heroSection');

const profileMetaItems = computed(() =>
    [
        profileData.location,
        profileData.timezone,
        profileData.responseTime,
        ...profileData.spokenLanguages,
    ].filter((item) => isProfileFieldFilled(item)),
);
const showMenu = ref<boolean>(false);
const showModal = ref<boolean>(false);
const showResumePreview = ref<boolean>(false);
const resumePreviewUrl = ref<string>('');
const resumePreviewLoading = ref<boolean>(false);
const resumePageUrl = computed<string>(
    () => `${import.meta.env.BASE_URL}resume/?lang=${locale.value === 'id' ? 'id' : 'en'}`,
);
const fileFormats = ref<FileFormat[]>(['pdf', 'svg', 'pptx', 'jpg', 'png']);

const roles = computed<string[]>(() => {
    const list = tm('heroSection.roles') as unknown;
    if (!Array.isArray(list)) return ['Flutter Developer'];
    return list.map((item) => rt(item));
});

const roleIndex = ref(0);
const currentRole = computed(() => roles.value[roleIndex.value % roles.value.length] ?? '');
let roleTimer: ReturnType<typeof setInterval> | null = null;

const selectedWorkProjects = computed(() => projectsData.slice(0, 3));

const openSelectedProject = (slug: string): void => {
    const el = document.getElementById('projects');
    el?.scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => {
        window.dispatchEvent(new CustomEvent('open-project-case-study', { detail: { slug } }));
    }, 150);
};

const companyLogos = [
    { name: 'Aestech', src: '/hansfolio/assets/icons/companies/aestech.webp' },
    { name: 'Bigio', src: '/hansfolio/assets/icons/companies/bigio.webp' },
    { name: 'Kabayan', src: '/hansfolio/assets/icons/companies/kabayan.webp' },
    { name: 'Konsulin', src: '/hansfolio/assets/icons/companies/konsulin.webp' },
    { name: 'MCN', src: '/hansfolio/assets/icons/companies/mcn.webp' },
];

const modalPanelRef = ref<HTMLElement | null>(null);
const resumePanelRef = ref<HTMLElement | null>(null);
useFocusTrap(modalPanelRef, computed(() => showModal.value));
useFocusTrap(resumePanelRef, computed(() => showResumePreview.value));

const scrollToContact = (): void => {
    const el = document.getElementById('contact');
    el?.scrollIntoView({ behavior: 'smooth' });
};

const onKeydown = (e: KeyboardEvent): void => {
    if (e.key !== 'Escape') return;
    if (showResumePreview.value) {
        closeResumePreview();
    } else if (showModal.value) {
        closeModal();
    }
};

watch(
    () => showModal.value || showResumePreview.value,
    (isOpen) => {
        document.body.style.overflow = isOpen ? 'hidden' : '';
    },
);

onMounted(() => {
    window.addEventListener('keydown', onKeydown);
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        roleTimer = setInterval(() => {
            roleIndex.value = (roleIndex.value + 1) % roles.value.length;
        }, 2800);
    }
});

onBeforeUnmount(() => {
    window.removeEventListener('keydown', onKeydown);
    if (roleTimer) clearInterval(roleTimer);
    document.body.style.overflow = '';
});

const downloadResume = async (): Promise<void> => {
    showMenu.value = false;
    const lang: 'en' | 'id' = locale.value === 'id' ? 'id' : 'en';
    const { downloadResumePdf } = await import('@/utils/resumePdf');
    await downloadResumePdf(lang);
};

const downloadPortfolio = (): void => {
    showModal.value = true;
};

const downloadPortfolioFile = (format: FileFormat): void => {
    const lang: LangCode = locale.value === 'id' ? 'id' : 'en';

    let fileName: string;

    if (format === 'pptx' || format === 'pdf') {
        fileName = `hansfolio-${lang}.${format}`;
    } else if (['png', 'svg', 'jpg'].includes(format)) {
        fileName = `hansfolio-${lang}-${format}.zip`;
    } else {
        return;
    }

    const filePath = `/hansfolio/assets/portfolio/${lang}/${fileName}`;

    const link = document.createElement('a');
    link.href = filePath;
    link.download = fileName;
    link.click();

    closeModal();
};

const closeModal = (): void => {
    showModal.value = false;
};

const openResumePreview = async (): Promise<void> => {
    showMenu.value = false;
    showResumePreview.value = true;
    resumePreviewLoading.value = true;
    try {
        const { getResumePdfObjectUrl } = await import('@/utils/resumePdf');
        const lang = locale.value === 'id' ? 'id' : 'en';
        const url = await getResumePdfObjectUrl(lang);
        if (resumePreviewUrl.value) URL.revokeObjectURL(resumePreviewUrl.value);
        resumePreviewUrl.value = url;
    } finally {
        resumePreviewLoading.value = false;
    }
};

const closeResumePreview = (): void => {
    showResumePreview.value = false;
    if (resumePreviewUrl.value) {
        URL.revokeObjectURL(resumePreviewUrl.value);
        resumePreviewUrl.value = '';
    }
};

const getButtonClass = (format: FileFormat): string => {
    switch (format) {
        case 'pdf':
            return 'text-red-600 dark:text-red-400 hover:border-red-500';
        case 'svg':
            return 'text-emerald-600 dark:text-green-400 hover:border-emerald-500';
        case 'pptx':
            return 'text-orange-600 dark:text-orange-400 hover:border-orange-500';
        case 'jpg':
            return 'text-amber-600 dark:text-yellow-400 hover:border-amber-500';
        case 'png':
            return 'text-blue-600 dark:text-blue-400 hover:border-blue-500';
        default:
            return 'text-foreground-muted hover:border-primary';
    }
};

const canAnimateFinePointer = (): boolean =>
    typeof window !== 'undefined' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const onHeroMove = (event: MouseEvent): void => {
    if (!canAnimateFinePointer()) return;
    const el = event.currentTarget as HTMLElement | null;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
    el.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
};

const magneticOffset = ref({ x: 0, y: 0 });
const magneticStyle = computed(() => ({
    transform: `translate3d(${magneticOffset.value.x}px, ${magneticOffset.value.y}px, 0)`,
}));

const onMagneticMove = (event: MouseEvent): void => {
    if (!canAnimateFinePointer()) return;
    const el = event.currentTarget as HTMLElement | null;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 8;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 8;
    magneticOffset.value = { x, y };
};

const onMagneticLeave = (): void => {
    magneticOffset.value = { x: 0, y: 0 };
};
</script>