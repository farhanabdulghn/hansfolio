<template>
    <div class="flex justify-center items-center h-full">
        <PhCircleNotch
            class="animate-spin h-14 w-14 text-primary"
            weight="bold"
            role="status"
            :aria-label="t('loading')"
        />
    </div>
</template>

<script setup lang="ts">
import { PhCircleNotch } from "@phosphor-icons/vue";
import { useSectionT } from "@/composables/useSectionT";

const t = useSectionT("common");
</script>