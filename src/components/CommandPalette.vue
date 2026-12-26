<template>
  <Teleport to="body">
    <transition enter-active-class="transition ease-out duration-150"
      enter-from-class="opacity-0" enter-to-class="opacity-100"
      leave-active-class="transition ease-in duration-100"
      leave-from-class="opacity-100" leave-to-class="opacity-0">
      <div v-if="isOpen"
        class="fixed inset-0 z-70 flex items-start justify-center bg-overlay/65 backdrop-blur-sm px-4 pt-[12vh] sm:pt-[15vh]"
        role="dialog" aria-modal="true" :aria-label="t('title')" @click.self="closePalette">
        <div ref="panelRef"
          class="w-full max-w-xl rounded-2xl bg-surface/95 backdrop-blur-xl border border-surface-border shadow-2xl shadow-primary/15 overflow-hidden">
          <!-- Search input -->
          <div class="flex items-center gap-3 px-4 py-3.5 border-b border-surface-border">
            <PhMagnifyingGlass class="w-5 h-5 text-foreground-muted shrink-0" weight="bold" aria-hidden="true" />
            <input ref="inputRef" v-model="query" type="text"
              role="combobox" aria-expanded="true" aria-controls="command-palette-list"
              :aria-activedescendant="activeItem ? `cmd-item-${activeItem.id}` : undefined"
              :placeholder="t('placeholder')"
              class="w-full bg-transparent text-foreground placeholder:text-foreground-muted text-sm sm:text-base focus:outline-none"
              @keydown="onInputKeydown" />
            <button type="button" @click="closePalette" :aria-label="t('close')"
              class="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium text-foreground-muted border border-surface-border bg-background/60 hover:text-foreground hover:border-primary/40 transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
              ESC
            </button>
          </div>

          <!-- Results -->
          <div id="command-palette-list" ref="listRef" role="listbox"
            class="max-h-[55vh] overflow-y-auto p-2 space-y-3">
            <div v-if="flatItems.length === 0" class="py-10 px-4 text-center text-sm text-foreground-muted">
              {{ t('empty') }}
            </div>

            <template v-for="group in groupedItems" :key="group.key">
              <div>
                <p class="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-foreground-muted">
                  {{ t(`groups.${group.key}`) }}
                </p>
                <ul class="space-y-0.5">
                  <li v-for="item in group.items" :key="item.id" :id="`cmd-item-${item.id}`" role="option"
                    :aria-selected="activeItem?.id === item.id">
                    <button type="button"
                      class="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors cursor-pointer focus-visible:outline-none"
                      :class="activeItem?.id === item.id
                        ? 'bg-linear-to-r from-primary/15 to-secondary/15 text-primary'
                        : 'text-foreground hover:bg-surface-hover'"
                      @mouseenter="activeIndex = getFlatIndex(item.id)"
                      @click="executeItem(item)">
                      <span class="flex items-center justify-center w-8 h-8 rounded-lg border shrink-0 transition-colors"
                        :class="activeItem?.id === item.id
                          ? 'border-primary/40 bg-primary/10 text-primary'
                          : 'border-surface-border bg-background/60 text-foreground-muted'">
                        <component :is="item.icon" class="w-4 h-4" weight="bold" aria-hidden="true" />
                      </span>
                      <span class="min-w-0 flex-1">
                        <span class="block text-sm font-medium truncate">{{ item.label }}</span>
                        <span v-if="item.subtitle" class="block text-xs text-foreground-muted truncate">
                          {{ item.subtitle }}
                        </span>
                      </span>
                      <PhArrowRight v-if="activeItem?.id === item.id" class="w-4 h-4 shrink-0 text-primary"
                        weight="bold" aria-hidden="true" />
                    </button>
                  </li>
                </ul>
              </div>
            </template>
          </div>

          <!-- Footer hints -->
          <div class="hidden sm:flex items-center justify-between px-4 py-2.5 border-t border-surface-border bg-background/50 text-[11px] text-foreground-muted">
            <div class="flex items-center gap-4">
              <span class="inline-flex items-center gap-1.5">
                <kbd class="px-1.5 py-0.5 rounded bg-surface border border-surface-border font-sans text-[10px]">↑↓</kbd>
                {{ t('hints.navigate') }}
              </span>
              <span class="inline-flex items-center gap-1.5">
                <kbd class="px-1.5 py-0.5 rounded bg-surface border border-surface-border font-sans text-[10px]">↵</kbd>
                {{ t('hints.select') }}
              </span>
              <span class="inline-flex items-center gap-1.5">
                <kbd class="px-1.5 py-0.5 rounded bg-surface border border-surface-border font-sans text-[10px]">esc</kbd>
                {{ t('hints.close') }}
              </span>
            </div>
            <span class="inline-flex items-center gap-1.5">
              <kbd class="px-1.5 py-0.5 rounded bg-surface border border-surface-border font-sans text-[10px]">⌘K</kbd>
            </span>
          </div>
        </div>
      </div>
    </transition>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch, type Component } from 'vue';
import { useI18n } from 'vue-i18n';
import {
  PhArrowRight,
  PhArrowUp,
  PhCertificate,
  PhCode,
  PhCompass,
  PhEnvelopeSimple,
  PhFolder,
  PhMagnifyingGlass,
  PhMoon,
  PhSun,
  PhTranslate,
  PhUser,
  PhWrench,
} from '@phosphor-icons/vue';
import { useFocusTrap } from '@/composables/useFocusTrap';
import { useSectionT } from '@/composables/useSectionT';
import { useTheme } from '@/composables/useTheme';

type GroupKey = 'sections' | 'projects' | 'actions';

interface CommandItem {
  id: string;
  group: GroupKey;
  label: string;
  subtitle?: string;
  keywords: string;
  icon: Component;
  action: () => void;
}

const t = useSectionT('commandPalette');
const { t: globalT, locale } = useI18n();
const { isDark, toggleTheme } = useTheme();

const isOpen = ref(false);
const query = ref('');
const activeIndex = ref(0);
const panelRef = ref<HTMLElement | null>(null);
const inputRef = ref<HTMLInputElement | null>(null);
const listRef = ref<HTMLElement | null>(null);

useFocusTrap(panelRef, isOpen);

const scrollToSelector = (selector: string) => {
  const el = document.querySelector(selector);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
};

const openProjectCaseStudy = (slug: string) => {
  scrollToSelector('#projects');
  window.setTimeout(() => {
    window.dispatchEvent(new CustomEvent('open-project-case-study', { detail: { slug } }));
  }, 150);
};

const projectItemsMeta = [
  { slug: 'quranAlBarkah', title: 'Quran Al Barkah', year: '2024', tech: 'Flutter Android' },
  { slug: 'aeslineDisplay', title: 'AESLINE DISPLAY', year: '2025', tech: 'Flutter Android TV Google TV' },
  { slug: 'qrGuestBook', title: 'QR Guest Book', year: '2024', tech: 'Flutter Android' },
  { slug: 'beningsApp', title: 'Benings App', year: '2024', tech: 'Flutter Android iOS' },
  { slug: 'aestechCustomer', title: 'Aestech Customer App', year: '2025', tech: 'Flutter Android iOS' },
];

const allItems = computed<CommandItem[]>(() => {
  const sections: CommandItem[] = [
    {
      id: 'sec-services',
      group: 'sections',
      label: globalT('navBar.service'),
      subtitle: globalT('serviceSection.kicker'),
      keywords: 'services layanan mobile web',
      icon: PhWrench,
      action: () => scrollToSelector('#services'),
    },
    {
      id: 'sec-about',
      group: 'sections',
      label: globalT('navBar.aboutMe'),
      subtitle: globalT('aboutSection.kicker'),
      keywords: 'about tentang education pendidikan bio',
      icon: PhUser,
      action: () => scrollToSelector('#about'),
    },
    {
      id: 'sec-skills',
      group: 'sections',
      label: globalT('navBar.skills'),
      subtitle: globalT('experienceAndSkillSection.kicker'),
      keywords: 'skills keahlian experience pengalaman kerja timeline',
      icon: PhCode,
      action: () => scrollToSelector('#skills'),
    },
    {
      id: 'sec-exploring',
      group: 'sections',
      label: globalT('techStackSection.title'),
      subtitle: globalT('techStackSection.kicker'),
      keywords: 'exploring tech stack typescript golang docker graphql',
      icon: PhCompass,
      action: () => scrollToSelector('#currently-learning'),
    },
    {
      id: 'sec-projects',
      group: 'sections',
      label: globalT('navBar.projects'),
      subtitle: globalT('latestProjectSection.kicker'),
      keywords: 'projects proyek portfolio case study karya',
      icon: PhFolder,
      action: () => scrollToSelector('#projects'),
    },
    {
      id: 'sec-certificates',
      group: 'sections',
      label: globalT('navBar.certificates'),
      subtitle: globalT('certificateSection.kicker'),
      keywords: 'certificates sertifikat credentials claude aestech',
      icon: PhCertificate,
      action: () => scrollToSelector('#certificates'),
    },
    {
      id: 'sec-contact',
      group: 'sections',
      label: globalT('navBar.contact'),
      subtitle: globalT('contactSection.kicker'),
      keywords: 'contact kontak email whatsapp hire',
      icon: PhEnvelopeSimple,
      action: () => scrollToSelector('#contact'),
    },
  ];

  const projects: CommandItem[] = projectItemsMeta.map((p) => ({
    id: `proj-${p.slug}`,
    group: 'projects',
    label: p.title,
    subtitle: `${globalT('latestProjectSection.caseStudy.available')} · ${p.year}`,
    keywords: `${p.title} ${p.tech} ${p.year} case study project`,
    icon: PhFolder,
    action: () => openProjectCaseStudy(p.slug),
  }));

  const actions: CommandItem[] = [
    {
      id: 'act-theme',
      group: 'actions',
      label: isDark.value ? t('actions.lightMode') : t('actions.darkMode'),
      keywords: 'theme tema dark light mode gelap terang',
      icon: isDark.value ? PhSun : PhMoon,
      action: () => toggleTheme(),
    },
    {
      id: 'act-lang',
      group: 'actions',
      label: locale.value === 'en' ? t('actions.switchToId') : t('actions.switchToEn'),
      keywords: 'language bahasa english indonesia locale i18n',
      icon: PhTranslate,
      action: () => {
        locale.value = locale.value === 'en' ? 'id' : 'en';
      },
    },
    {
      id: 'act-top',
      group: 'actions',
      label: globalT('common.backToTop'),
      keywords: 'top atas hero home scroll',
      icon: PhArrowUp,
      action: () => window.scrollTo({ top: 0, behavior: 'smooth' }),
    },
  ];

  return [...sections, ...projects, ...actions];
});

const flatItems = computed(() => {
  const q = query.value.trim().toLowerCase();
  if (!q) return allItems.value;
  return allItems.value.filter(
    (item) =>
      item.label.toLowerCase().includes(q) ||
      (item.subtitle?.toLowerCase().includes(q) ?? false) ||
      item.keywords.toLowerCase().includes(q),
  );
});

const groupedItems = computed(() => {
  const order: GroupKey[] = ['sections', 'projects', 'actions'];
  return order
    .map((key) => ({
      key,
      items: flatItems.value.filter((item) => item.group === key),
    }))
    .filter((group) => group.items.length > 0);
});

const activeItem = computed(() => flatItems.value[activeIndex.value] ?? null);

const getFlatIndex = (id: string) => flatItems.value.findIndex((item) => item.id === id);

const openPalette = async () => {
  query.value = '';
  activeIndex.value = 0;
  isOpen.value = true;
  await nextTick();
  inputRef.value?.focus();
};

const closePalette = () => {
  isOpen.value = false;
};

const executeItem = (item: CommandItem) => {
  closePalette();
  item.action();
};

const scrollActiveIntoView = async () => {
  await nextTick();
  const id = activeItem.value?.id;
  if (!id || !listRef.value) return;
  const el = listRef.value.querySelector<HTMLElement>(`#cmd-item-${id}`);
  el?.scrollIntoView({ block: 'nearest' });
};

const onInputKeydown = (e: KeyboardEvent) => {
  const count = flatItems.value.length;
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    if (count === 0) return;
    activeIndex.value = (activeIndex.value + 1) % count;
    scrollActiveIntoView();
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    if (count === 0) return;
    activeIndex.value = (activeIndex.value - 1 + count) % count;
    scrollActiveIntoView();
  } else if (e.key === 'Enter') {
    e.preventDefault();
    if (activeItem.value) executeItem(activeItem.value);
  } else if (e.key === 'Escape') {
    e.preventDefault();
    closePalette();
  }
};

const onGlobalKeydown = (e: KeyboardEvent) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (isOpen.value) {
      closePalette();
    } else {
      openPalette();
    }
  } else if (e.key === 'Escape' && isOpen.value) {
    e.preventDefault();
    closePalette();
  }
};

const onOpenEvent = () => {
  openPalette();
};

watch(query, () => {
  activeIndex.value = 0;
});

watch(isOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : '';
});

onMounted(() => {
  window.addEventListener('keydown', onGlobalKeydown);
  window.addEventListener('open-command-palette', onOpenEvent);
});

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onGlobalKeydown);
  window.removeEventListener('open-command-palette', onOpenEvent);
  document.body.style.overflow = '';
});
</script>
