<template>
    <button v-if="isVisible" @click="scrollToTop" :aria-label="t('backToTop')"
        class="fixed bottom-4 right-4 bg-linear-to-r from-primary to-pink-500 text-white rounded-full w-12 h-12 flex items-center justify-center text-xl cursor-pointer transition-opacity duration-300 hover:bg-blue-600">
        ↑
    </button>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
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
    window.addEventListener('scroll', handleScroll);
});

onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll);
});
</script>