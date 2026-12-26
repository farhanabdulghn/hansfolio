<template>
    <button v-if="isVisible" @click="scrollToTop" :aria-label="t('backToTop')"
        class="fixed bottom-4 right-4 z-30 bg-linear-to-r from-primary to-secondary text-white rounded-full w-12 h-12 flex items-center justify-center text-xl cursor-pointer transition duration-300 hover:brightness-110 hover:scale-105 hover:-translate-y-1 shadow-lg shadow-primary/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background">
        <PhArrowUp class="w-5 h-5" weight="bold" aria-hidden="true" />
    </button>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import { PhArrowUp } from '@phosphor-icons/vue';
import { useSectionT } from '@/composables/useSectionT';

const t = useSectionT('common');
const isVisible = ref(false);
const handleScroll = () => {
    isVisible.value = window.scrollY > 300;
}
const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

onMounted(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
});

onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll);
});
</script>