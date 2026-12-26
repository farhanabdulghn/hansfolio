<template>
    <header
        class="sticky top-0 z-40 flex justify-between items-center p-4 sm:p-6 backdrop-blur-xl bg-background/70 border-b border-surface-border transition-colors duration-300">
        <div class="absolute top-0 left-0 h-[3px] w-full bg-surface-border pointer-events-none" aria-hidden="true">
            <div class="h-full bg-linear-to-r from-primary via-secondary to-accent transition-[width] duration-150 ease-out"
                :style="{ width: `${scrollProgress}%` }"></div>
        </div>
        <div class="relative z-50">
            <img src="/assets/icons/logo.png" alt="Farhan Abdul Ghani" class="h-14 sm:h-20 w-auto">
        </div>
        <nav id="primary-navigation" :class="['fixed inset-0 z-30 flex flex-col items-center justify-center bg-background/95 backdrop-blur-xl md:relative md:inset-auto md:bg-transparent md:backdrop-blur-none md:flex md:flex-row',
            isMenuOpen ? 'block' : 'hidden'
        ]">
            <ul class="flex flex-col items-center space-y-6 md:flex-row md:space-x-6 md:space-y-0">
                <li v-for="menu in menus" :key="menu.name">
                    <a :href="menu.href" class="nav-link block transition ease-linear text-2xl md:text-base lg:text-lg"
                        :class="activeSection === menu.href ? 'nav-link--active text-primary font-semibold' : 'text-foreground hover:text-primary'"
                        @click="scrollToSection(menu.href)">
                        {{ t(`${menu.name}`) }}
                    </a>
                </li>
            </ul>
        </nav>
        <!-- Global controls (always visible on mobile & desktop) + Hamburger -->
        <div class="relative z-50 flex items-center gap-2 sm:gap-3">
            <button type="button" @click="toggleTheme"
                :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
                :title="isDark ? 'Light mode' : 'Dark mode'"
                class="flex items-center justify-center w-9 h-9 rounded-full bg-surface/80 backdrop-blur border border-surface-border text-foreground transition hover:border-primary hover:text-primary hover:shadow-primary/25 hover:shadow-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                <svg v-if="isDark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                    class="w-4 h-4 transition-transform duration-300 rotate-0">
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
                <svg v-else xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                    class="w-4 h-4 transition-transform duration-300 rotate-0">
                    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                </svg>
            </button>
            <div class="relative" v-click-outside="closeLangMenu">
                <button ref="langTriggerRef" type="button"
                    @click="toggleLangMenu"
                    @keydown="onLangTriggerKeydown"
                    :aria-expanded="isLangOpen"
                    aria-haspopup="listbox"
                    aria-controls="language-menu"
                    class="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-full bg-surface/80 backdrop-blur border border-surface-border text-foreground text-xs transition hover:border-primary hover:shadow-primary/30 hover:shadow-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                    <span class="text-base leading-none">{{ currentLanguage.flag }}</span>
                    <span class="uppercase tracking-wide">{{ currentLanguage.code }}</span>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"
                        class="w-3.5 h-3.5 text-foreground-muted transition-transform duration-200"
                        :class="{ 'rotate-180': isLangOpen }">
                        <path fill-rule="evenodd"
                            d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                            clip-rule="evenodd" />
                    </svg>
                </button>
                <transition enter-active-class="transition ease-out duration-150"
                    enter-from-class="opacity-0 -translate-y-1" enter-to-class="opacity-100 translate-y-0"
                    leave-active-class="transition ease-in duration-100"
                    leave-from-class="opacity-100 translate-y-0" leave-to-class="opacity-0 -translate-y-1">
                    <ul v-if="isLangOpen" id="language-menu" role="listbox"
                        :aria-activedescendant="`lang-option-${languages[focusedLangIndex]?.code}`"
                        tabindex="-1"
                        @keydown="onLangListKeydown"
                        class="absolute right-0 mt-2 min-w-44 rounded-xl bg-surface/95 backdrop-blur-xl border border-surface-border shadow-lg shadow-primary/10 overflow-hidden z-50">
                        <li v-for="(lang, index) in languages" :key="lang.code"
                            :id="`lang-option-${lang.code}`"
                            role="option"
                            :aria-selected="currentLocale === lang.code">
                            <button
                                :ref="(el) => setLangOptionRef(el as HTMLButtonElement | null, index)"
                                type="button"
                                @click="selectLocale(lang.code)"
                                @mouseenter="focusedLangIndex = index"
                                class="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-left text-foreground transition hover:bg-surface-hover cursor-pointer focus-visible:outline-none focus-visible:bg-surface-hover"
                                :class="{
                                    'bg-linear-to-r from-primary/20 to-secondary/20': currentLocale === lang.code,
                                    'bg-surface-hover': focusedLangIndex === index && currentLocale !== lang.code,
                                }">
                                <span class="text-base leading-none">{{ lang.flag }}</span>
                                <span>{{ lang.name }}</span>
                                <svg v-if="currentLocale === lang.code" xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 20 20" fill="currentColor" class="w-4 h-4 ml-auto text-primary">
                                    <path fill-rule="evenodd"
                                        d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                                        clip-rule="evenodd" />
                                </svg>
                            </button>
                        </li>
                    </ul>
                </transition>
            </div>
            <div class="md:hidden">
                <button type="button"
                    class="block text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg p-1 cursor-pointer"
                    :aria-expanded="isMenuOpen"
                    aria-controls="primary-navigation"
                    :aria-label="isMenuOpen ? 'Close menu' : 'Open menu'"
                    @click="isMenuOpen = !isMenuOpen">
                    <svg v-if="isMenuOpen" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" stroke-width="2" stroke-linecap="round" class="w-8 h-8">
                        <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                    <svg v-else xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                        stroke-width="2" stroke-linecap="round" class="w-8 h-8">
                        <path d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>
            </div>
        </div>
    </header>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted, nextTick } from 'vue';
import { useI18n } from 'vue-i18n';
import type { ObjectDirective } from 'vue';
import { useSectionT } from '@/composables/useSectionT';
import { useTheme } from '@/composables/useTheme';

interface MenuItem {
    name: string;
    href: string;
}

interface Language {
    code: string;
    name: string;
    flag: string;
}

interface ClickOutsideElement extends HTMLElement {
    __clickOutsideHandler__?: (event: MouseEvent) => void;
}

const { locale } = useI18n();
const t = useSectionT('navBar');
const { isDark, toggleTheme } = useTheme();

const menus = ref<MenuItem[]>([
    { name: 'service', href: '#services' },
    { name: 'aboutMe', href: '#about' },
    { name: 'skills', href: '#skills' },
    { name: 'projects', href: '#projects' },
    { name: 'certificates', href: '#certificates' },
    { name: 'contact', href: '#contact' },
]);

const isMenuOpen = ref(false);
const scrollToSection = (href: string) => {
    isMenuOpen.value = false;
    const section = document.querySelector(href);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
};

const languages = ref<Language[]>([
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'id', name: 'Bahasa Indonesia', flag: '🇮🇩' },
]);

const currentLocale = computed({
    get: (): string => locale.value,
    set: (newLocale: string) => {
        locale.value = newLocale;
    },
});

const currentLanguage = computed(() =>
    languages.value.find((lang) => lang.code === currentLocale.value) || languages.value[0]
);

const isLangOpen = ref(false);
const focusedLangIndex = ref(0);
const langTriggerRef = ref<HTMLButtonElement | null>(null);
const langOptionRefs = ref<(HTMLButtonElement | null)[]>([]);

const setLangOptionRef = (el: HTMLButtonElement | null, index: number) => {
    langOptionRefs.value[index] = el;
};

const openLangMenu = async (initialIndex?: number) => {
    isLangOpen.value = true;
    const currentIdx = languages.value.findIndex((lang) => lang.code === currentLocale.value);
    focusedLangIndex.value = initialIndex ?? (currentIdx >= 0 ? currentIdx : 0);
    await nextTick();
    langOptionRefs.value[focusedLangIndex.value]?.focus();
};

const toggleLangMenu = () => {
    if (isLangOpen.value) {
        isLangOpen.value = false;
    } else {
        openLangMenu();
    }
};

const selectLocale = (code: string) => {
    currentLocale.value = code;
    isLangOpen.value = false;
    langTriggerRef.value?.focus();
};

const onLangTriggerKeydown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLangMenu();
    } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        openLangMenu(languages.value.length - 1);
    } else if (e.key === 'Escape' && isLangOpen.value) {
        e.preventDefault();
        isLangOpen.value = false;
    }
};

const onLangListKeydown = (e: KeyboardEvent) => {
    const count = languages.value.length;
    if (count === 0) return;

    if (e.key === 'ArrowDown') {
        e.preventDefault();
        focusedLangIndex.value = (focusedLangIndex.value + 1) % count;
        langOptionRefs.value[focusedLangIndex.value]?.focus();
    } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        focusedLangIndex.value = (focusedLangIndex.value - 1 + count) % count;
        langOptionRefs.value[focusedLangIndex.value]?.focus();
    } else if (e.key === 'Home') {
        e.preventDefault();
        focusedLangIndex.value = 0;
        langOptionRefs.value[0]?.focus();
    } else if (e.key === 'End') {
        e.preventDefault();
        focusedLangIndex.value = count - 1;
        langOptionRefs.value[count - 1]?.focus();
    } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const selected = languages.value[focusedLangIndex.value];
        if (selected) selectLocale(selected.code);
    } else if (e.key === 'Escape') {
        e.preventDefault();
        isLangOpen.value = false;
        langTriggerRef.value?.focus();
    }
};

watch(
    locale,
    (newLocale) => {
        document.documentElement.lang = newLocale;
    },
    { immediate: true }
);

const closeLangMenu = () => {
    isLangOpen.value = false;
};

const activeSection = ref<string>('');
const scrollProgress = ref<number>(0);
let scrollObserver: IntersectionObserver | null = null;

const updateScrollProgress = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    scrollProgress.value = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
};

const setupScrollSpy = () => {
    const sections = menus.value
        .map((menu) => document.querySelector<HTMLElement>(menu.href))
        .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    scrollObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    activeSection.value = `#${entry.target.id}`;
                }
            });
        },
        {
            rootMargin: '-40% 0px -55% 0px',
            threshold: 0,
        }
    );

    sections.forEach((section) => scrollObserver?.observe(section));
};

onMounted(async () => {
    await nextTick();
    setupScrollSpy();
    updateScrollProgress();
    window.addEventListener('scroll', updateScrollProgress, { passive: true });
});

onUnmounted(() => {
    scrollObserver?.disconnect();
    window.removeEventListener('scroll', updateScrollProgress);
});

const vClickOutside: ObjectDirective<ClickOutsideElement, (event: MouseEvent) => void> = {
    mounted(el, binding) {
        el.__clickOutsideHandler__ = (event: MouseEvent) => {
            if (!(el === event.target || el.contains(event.target as Node))) {
                binding.value(event);
            }
        };
        document.addEventListener('click', el.__clickOutsideHandler__);
    },
    unmounted(el) {
        if (el.__clickOutsideHandler__) {
            document.removeEventListener('click', el.__clickOutsideHandler__);
        }
    },
};
</script>