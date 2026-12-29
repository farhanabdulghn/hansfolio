<template>
    <footer class="mt-20 border-t border-surface-border z-10 text-foreground">
        <div class="container mx-auto p-8 sm:p-12 flex flex-col gap-6" data-aos="fade-up">
            <div class="flex flex-col md:flex-row items-center justify-between gap-6">
                <div class="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
                    <img src="/assets/icons/logo.png" alt="Farhan Abdul Ghani" width="512" height="512" class="h-14 w-auto">
                    <div>
                        <p class="text-foreground-muted text-sm">{{ t("copyright", { year: currentYear }) }}</p>
                        <p v-if="localTimeText" class="text-xs text-foreground-muted/80 mt-0.5 truncate max-w-xs">
                            {{ t("localTime") }}: {{ localTimeText }}
                        </p>
                    </div>
                </div>
                <nav aria-label="Footer navigation" class="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
                    <a v-for="item in navItems" :key="item.id" :href="item.href"
                        class="text-xs font-medium text-foreground-muted hover:text-primary transition-colors">
                        {{ globalT(item.labelKey) }}
                    </a>
                </nav>
                <div class="flex items-center gap-2.5">
                    <a v-for="social in socials" :key="social.id" :href="social.url" target="_blank" rel="noopener noreferrer"
                        :aria-label="social.label" :title="social.label"
                        class="h-9 w-9 rounded-full bg-surface/70 border border-surface-border flex items-center justify-center text-foreground-muted hover:text-primary hover:border-primary/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                        <SocialIcon :icon="social.id" />
                    </a>
                </div>
            </div>
        </div>
    </footer>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { useI18n } from "vue-i18n";
import { useSectionT } from "@/composables/useSectionT";
import { footerSocials } from "@/data/socials";
import { footerNavItems } from "@/data/navigation";
import { isProfileFieldFilled, profileData } from "@/data/profile";
import SocialIcon from "./SocialIcon.vue";

const t = useSectionT("footerSection");
const { t: globalT } = useI18n();
const currentYear = new Date().getFullYear();

const socials = footerSocials;
const navItems = footerNavItems;

const localTimeText = ref('');
let timeInterval: ReturnType<typeof setInterval> | null = null;

const updateLocalTime = () => {
    if (!isProfileFieldFilled(profileData.timezone)) {
        localTimeText.value = '';
        return;
    }
    try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
            timeZone: profileData.timezone,
            hour: '2-digit',
            minute: '2-digit',
        }).format(new Date());
        localTimeText.value = `${formatted} (${profileData.timezone})`;
    } catch {
        localTimeText.value = '';
    }
};

onMounted(() => {
    if (!isProfileFieldFilled(profileData.timezone)) return;
    updateLocalTime();
    timeInterval = setInterval(updateLocalTime, 30000);
});

onBeforeUnmount(() => {
    if (timeInterval) clearInterval(timeInterval);
});
</script>