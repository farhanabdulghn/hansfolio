<template>
    <div class="flex justify-center items-center h-full">
        <svg class="animate-spin h-16 w-16 text-foreground" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
            role="status" :aria-label="t('loading')">
            <defs>
                <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#f97316" />
                    <stop offset="100%" stop-color="#ec4899" />
                </linearGradient>
            </defs>
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="url(#gradient1)" stroke-width="4" fill="none">
            </circle>
            <path fill="#f97316" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
        </svg>
    </div>
</template>

<script setup lang="ts">
import { useSectionT } from "@/composables/useSectionT";

const t = useSectionT("common");
</script>