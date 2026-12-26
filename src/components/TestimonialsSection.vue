<template>
  <section
    v-if="filledTestimonials.length"
    class="text-foreground mt-24 scroll-mt-24"
    id="testimonials"
  >
    <div class="px-4 xl:px-16">
      <div class="mb-10" data-aos="fade-down">
        <p class="text-xs font-semibold uppercase tracking-[0.22em] text-foreground-muted mb-2">
          {{ t('kicker') }}
        </p>
        <h2 class="text-4xl font-bold text-foreground tracking-tight">
          {{ t('title') }}
        </h2>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        <figure
          v-for="(item, index) in filledTestimonials"
          :key="`${item.name}-${index}`"
          data-aos="fade-up"
          :data-aos-delay="index * 80"
          class="flex flex-col justify-between p-6 sm:p-8 rounded-2xl border border-surface-border bg-surface/60"
        >
          <blockquote class="text-foreground leading-relaxed text-base mb-6">
            “{{ item.quote }}”
          </blockquote>
          <figcaption class="pt-4 border-t border-surface-border flex items-center justify-between gap-3">
            <div class="min-w-0">
              <p class="text-sm font-semibold text-foreground truncate">{{ item.name }}</p>
              <p class="text-xs text-foreground-muted truncate">
                <template v-if="isFilled(item.role)">{{ item.role }}</template>
                <template v-if="isFilled(item.role) && isFilled(item.company)"> &bull; </template>
                <template v-if="isFilled(item.company)">{{ item.company }}</template>
              </p>
            </div>
            <a
              v-if="isFilled(item.link)"
              :href="item.link"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="`${t('viewSource')} — ${item.name}`"
              class="shrink-0 text-foreground-muted hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded p-1"
            >
              <PhArrowSquareOut class="w-4 h-4" weight="regular" aria-hidden="true" />
            </a>
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { PhArrowSquareOut } from '@phosphor-icons/vue';
import { useSectionT } from '@/composables/useSectionT';
import { testimonialsData } from '@/data/testimonials';

const t = useSectionT('testimonialsSection');

const isFilled = (value?: string): boolean => Boolean(value && value !== 'TBD');

const filledTestimonials = computed(() =>
  testimonialsData.filter((item) => isFilled(item.name) && isFilled(item.quote)),
);
</script>
