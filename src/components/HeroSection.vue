<template>
    <section class="spotlight-surface relative w-full overflow-x-clip" @mousemove="onHeroMove">
        <div class="spotlight-glow" aria-hidden="true"></div>
        <div class="absolute top-0 inset-x-0 h-64 flex items-start pointer-events-none">
            <div class="h-32 w-2/3 bg-linear-to-br from-accent-800 via-secondary/40 to-transparent blur-3xl opacity-45 animate-float-slow"></div>
            <div class="h-28 w-3/5 bg-linear-to-l from-primary/50 via-accent-600 to-transparent opacity-35 blur-3xl animate-float-slower"></div>
        </div>
        <div class="w-full px-5 sm:px-8 md:px-12 lg:px-8 max-w-5xl lg:max-w-7xl mx-auto relative">
            <div
                class="grid lg:grid-cols-2 gap-10 xl:gap-14 relative pt-24 lg:max-w-none max-w-2xl md:max-w-3xl mx-auto">
                <div class="lg:py-6">
                    <div class="text-center lg:text-left hero-enter">
                        <div class="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-4">
                            <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/25">
                                <span class="relative flex h-2 w-2" aria-hidden="true">
                                    <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                    <span class="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                                </span>
                                {{ t("status") }}
                            </span>
                            <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-surface/80 text-foreground border border-surface-border backdrop-blur-sm">
                                <transition name="role-fade" mode="out-in">
                                    <span :key="currentRole">{{ currentRole }}</span>
                                </transition>
                            </span>
                            <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-surface/80 text-foreground-muted border border-surface-border backdrop-blur-sm">
                                {{ t("since") }}
                            </span>
                        </div>
                        <h1 class="pt-2 text-foreground font-bold text-4xl md:text-5xl lg:text-6xl">
                            {{ t("hi") }} <span
                                class="gradient-sweep text-transparent bg-clip-text bg-linear-to-r from-primary via-secondary to-accent">
                                Farhan
                            </span>🤙🏻
                        </h1>
                    </div>
                    <p class="text-foreground-muted pt-8 text-center lg:text-left mx-auto max-w-xl hero-enter hero-enter-delay-1">
                        {{ t("desc") }}
                    </p>
                    <div class="flex items-center gap-3 pt-9 flex-col sm:flex-row sm:w-max sm:mx-auto lg:mx-0 hero-enter hero-enter-delay-2">
                        <button
                            type="button"
                            class="btn-shine px-6 md:px-7 py-3 rounded-full relative group w-full sm:w-max flex justify-center cursor-pointer transition-transform duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                            :style="magneticStyle"
                            @click="scrollToContact"
                            @mousemove="onMagneticMove"
                            @mouseleave="onMagneticLeave">
                            <span
                                class="absolute inset-0 rounded-full group-hover:scale-105 origin-center transition-all ease-in-out bg-linear-to-r from-primary to-secondary shadow-lg shadow-primary/40 border-2 border-transparent"></span>
                            <span class="relative flex items-center justify-center text-white">{{
                                t("actions.hireMe") }}</span>
                        </button>
                        <div class="relative" @mouseenter="showMenu = true" @mouseleave="showMenu = false">
                            <button
                                class="border border-primary/70 backdrop-blur-sm px-6 md:px-7 py-3 rounded-full relative group w-full sm:w-max flex justify-center transition hover:border-primary hover:bg-primary/10 cursor-pointer">
                                <div class="flex items-center">
                                    <svg class="download-icon transition-transform duration-300 group-hover:translate-y-0.5" width="18" height="22" viewBox="0 0 18 22" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <path d="M13 9L9 13M9 13L5 9M9 13V1" stroke="#f97316" stroke-width="2"
                                            stroke-linecap="round" stroke-linejoin="round" />
                                        <path
                                            d="M1 17V18C1 18.7956 1.31607 19.5587 1.87868 20.1213C2.44129 20.6839 3.20435 21 4 21H14C14.7956 21 15.5587 20.6839 16.1213 20.1213C16.6839 19.5587 17 18.7956 17 18V17"
                                            stroke="#f97316" stroke-width="2" stroke-linecap="round" />
                                    </svg>
                                    <span class="pl-2 text-primary">{{ t("actions.downloadResume") }}</span>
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
                                    <a :href="resumePath" :download="resume"
                                        class="block px-4 py-2.5 w-full text-left text-foreground text-sm transition hover:bg-surface-hover">
                                        {{ t("actions.downloadCv") }}
                                    </a>
                                    <button @click="downloadPortfolio"
                                        class="block px-4 py-2.5 w-full text-left text-foreground text-sm transition hover:bg-surface-hover cursor-pointer">
                                        {{ t("actions.downloadPortfolio") }}
                                    </button>
                                </div>
                            </transition>
                        </div>
                    </div>
                    <!-- Social strip -->
                    <div class="pt-7 flex items-center justify-center lg:justify-start gap-3 hero-enter hero-enter-delay-3">
                        <span class="text-xs font-medium text-foreground-muted uppercase tracking-wider mr-1">{{ t("socialLabel") }}</span>
                        <a
                            v-for="social in heroSocials"
                            :key="social.label"
                            :href="social.url"
                            target="_blank"
                            rel="noopener noreferrer"
                            :aria-label="social.label"
                            :title="social.label"
                            class="h-9 w-9 rounded-full glass-card flex items-center justify-center text-foreground-muted hover:text-primary hover:border-primary/50 hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                        >
                            <SocialIcon :icon="social.id" class="w-4 h-4" />
                        </a>
                    </div>
                </div>
                <div class="lg:h-full md:flex hero-enter hero-enter-delay-3">
                    <div class="flex w-full h-80 min-h-80 sm:h-96 sm:min-h-96 lg:min-h-[none] lg:w-full lg:h-full items-center relative">
                        <div
                            class="absolute z-0 top-1/2 -translate-y-1/2 w-5/6 right-0 h-[calc(80%+20px)] bg-linear-to-tr opacity-30 from-accent-800 via-secondary/50 to-primary blur-3xl animate-pulse-soft pointer-events-none">
                        </div>
                        <div
                            class="absolute h-full z-10 p-1.5 -translate-y-1/2 top-1/2 lg:right-3 md:right-40 sm:right-16 rounded-full bg-linear-to-tr from-primary via-secondary to-accent shadow-xl shadow-primary/30 aspect-square">
                            <img src="/assets/images/top_picture.jpg" alt="Farhan Abdul Ghani" width="500" height="500"
                                fetchpriority="high" decoding="async" class="w-full h-full rounded-full object-cover ring-4 ring-background">
                            <svg viewBox="0 0 100 100" aria-hidden="true"
                                class="absolute -inset-5 sm:-inset-6 w-[calc(100%+2.5rem)] sm:w-[calc(100%+3rem)] h-[calc(100%+2.5rem)] sm:h-[calc(100%+3rem)] pointer-events-none motion-safe:animate-spin-slow">
                                <defs>
                                    <path id="hero-badge-ring" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" fill="none" />
                                </defs>
                                <text class="fill-foreground-muted" style="font-size:7px; letter-spacing:1.5px;">
                                    <textPath href="#hero-badge-ring">{{ t("ringText") }}</textPath>
                                </text>
                            </svg>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <!-- Worked-with logo strip -->
        <div class="w-full max-w-5xl lg:max-w-7xl mx-auto px-5 sm:px-8 md:px-12 lg:px-8 mt-12 sm:mt-16 pb-14" data-aos="fade-up">
            <p class="text-center text-xs font-semibold uppercase tracking-[0.22em] text-foreground-muted mb-5">
                {{ t("workedWith") }}
            </p>
            <div
                class="relative overflow-hidden py-1 mask-[linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
                <ul class="marquee-track flex w-max items-center gap-12 sm:gap-16 animate-marquee hover:[animation-play-state:paused]">
                    <li v-for="company in companyLogos" :key="company.name"
                        class="shrink-0 flex items-center">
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
        <div v-if="showModal" role="dialog" aria-modal="true" :aria-label="t('modal.title')"
            @click.self="closeModal"
            class="fixed inset-0 bg-overlay/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <transition enter-active-class="transition ease-out duration-200" enter-from-class="opacity-0 scale-95"
                enter-to-class="opacity-100 scale-100" leave-active-class="transition ease-in duration-150"
                leave-from-class="opacity-100 scale-100" leave-to-class="opacity-0 scale-95">
                <div v-if="showModal" ref="modalPanelRef"
                    class="relative bg-surface/95 backdrop-blur-xl border border-surface-border rounded-xl shadow-2xl shadow-primary/15 p-6 w-11/12 max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl overflow-y-auto">
                    <button @click="closeModal"
                        class="absolute top-4 right-4 text-foreground-muted hover:text-foreground transition text-2xl leading-none cursor-pointer">
                        &times;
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
                    <button @click="closeResumePreview"
                        class="absolute top-3 right-3 text-foreground-muted hover:text-foreground transition text-2xl leading-none z-10 cursor-pointer">
                        &times;
                    </button>
                    <div class="flex items-center justify-center gap-3 mb-4">
                        <h2 class="text-lg font-semibold text-foreground">{{ t("resumePreview.title") }}</h2>
                        <a :href="resumeFliplinkUrl" target="_blank" rel="noopener noreferrer"
                            :title="t('resumePreview.openLinkTitle')"
                            class="flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-full border border-primary text-primary hover:bg-primary hover:text-white transition">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                                class="w-3.5 h-3.5">
                                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                                <path d="M15 3h6v6" />
                                <path d="M10 14 21 3" />
                            </svg>
                            {{ t("resumePreview.openLink") }}
                        </a>
                    </div>
                    <div class="w-full rounded-lg overflow-hidden border border-surface-border">
                        <iframe :src="resumeFliplinkUrl" :title="t('resumePreview.title')" width="100%"
                            height="600" allowfullscreen class="block border-0"></iframe>
                    </div>
                </div>
            </transition>
        </div>
    </transition>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { useSectionT } from '@/composables/useSectionT';
import { useFocusTrap } from '@/composables/useFocusTrap';
import { heroSocials } from '@/data/socials';
import SocialIcon from './SocialIcon.vue';

type FileFormat = 'pdf' | 'svg' | 'pptx' | 'jpg' | 'png';
type LangCode = 'en' | 'id';

const { locale, tm, rt } = useI18n();
const t = useSectionT('heroSection');

const resume = ref<string>('Resume_Farhan_Abdul_Ghani.pdf');
const resumeFliplinkUrl = ref<string>('https://go.fliplink.me/view/048C2B19-37F4-4579-B60A-EF8D695EA2E5');
const showMenu = ref<boolean>(false);
const showModal = ref<boolean>(false);
const showResumePreview = ref<boolean>(false);
const fileFormats = ref<FileFormat[]>(['pdf', 'svg', 'pptx', 'jpg', 'png']);

const resumePath = computed<string>(() => `/hansfolio/assets/${resume.value}`);

const roles = computed<string[]>(() => {
    const list = tm('heroSection.roles') as unknown;
    if (!Array.isArray(list)) return ['Flutter Developer'];
    return list.map((item) => rt(item));
});

const roleIndex = ref(0);
const currentRole = computed(() => roles.value[roleIndex.value % roles.value.length] ?? '');
let roleTimer: ReturnType<typeof setInterval> | null = null;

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

const openResumePreview = (): void => {
    showMenu.value = false;
    showResumePreview.value = true;
};

const closeResumePreview = (): void => {
    showResumePreview.value = false;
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