<template>
    <section class="text-foreground mt-24 sm:mt-28 scroll-mt-24" id="services">
        <div class="px-4 xl:pl-16" data-aos="fade-down">
            <p class="text-xs font-semibold uppercase tracking-[0.22em] text-foreground-muted mb-2">{{ t("kicker") }}</p>
            <h2 class="text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">{{ t("title") }}</h2>
        </div>
        <div
            class="py-8 xl:px-16 sm:py-12 grid grid-cols-1 gap-8 pt-10 sm:grid-cols-2 md:gap-8 md:pt-12 lg:grid-cols-2">
            <div v-for="(service, index) in services" :key="service.slug" data-aos="zoom-in"
                :data-aos-delay="index * 100"
                class="glass-card group px-8 py-12 rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-foreground/30">
                <div
                    class="mx-auto h-20 w-20 text-center xl:h-24 xl:w-24 text-foreground transition-transform duration-300 group-hover:-translate-y-1">
                    <PhDeviceMobile v-if="service.icon === 'mobile'" class="w-full h-full" weight="light" aria-hidden="true" />
                    <PhCode v-else class="w-full h-full" weight="light" aria-hidden="true" />
                </div>
                <div class="text-center">
                    <h3
                        class="pt-8 text-lg font-semibold uppercase tracking-wide text-foreground lg:text-xl">
                        {{ getLocalizedText(service.name) }}
                    </h3>
                    <p class="text-foreground-muted pt-4 text-sm group-hover:text-foreground transition-colors md:text-base">
                        <span v-html="getLocalizedText(service.description)
                            .replace(
                                'Flutter',
                                '<span class=\'text-blue-500\'>Flutter</span>',
                            )
                            .replace(
                                'Vue.js',
                                '<span class=\'text-green-500\'>Vue.js</span>',
                            )
                            "></span>
                    </p>
                    <div
                        v-if="getServiceList(service.deliverables).length || getServiceList(service.outcomes).length"
                        class="mt-6 pt-5 border-t border-surface-border text-left space-y-4"
                    >
                        <div v-if="getServiceList(service.deliverables).length">
                            <p class="text-[11px] font-semibold uppercase tracking-wider text-foreground-muted mb-2">
                                {{ t("labels.deliverables") }}
                            </p>
                            <ul class="space-y-1 text-sm text-foreground-muted list-disc list-inside">
                                <li v-for="item in getServiceList(service.deliverables)" :key="item">
                                    {{ item }}
                                </li>
                            </ul>
                        </div>
                        <div v-if="getServiceList(service.outcomes).length">
                            <p class="text-[11px] font-semibold uppercase tracking-wider text-foreground-muted mb-2">
                                {{ t("labels.outcomes") }}
                            </p>
                            <ul class="space-y-1 text-sm text-foreground-muted list-disc list-inside">
                                <li v-for="item in getServiceList(service.outcomes)" :key="item">
                                    {{ item }}
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useI18n } from "vue-i18n";
import { PhCode, PhDeviceMobile } from "@phosphor-icons/vue";
import { useSectionT } from "@/composables/useSectionT";
import { servicesData, type ServiceItem } from "@/data/services";

const t = useSectionT("serviceSection");
const { locale } = useI18n();

const getLocalizedText = (field: { en: string; id: string }): string =>
    locale.value === "id" ? field.id || field.en : field.en;

const getServiceList = (field: { en: string[]; id: string[] }): string[] => {
    const raw = locale.value === "id" ? field.id : field.en;
    return (raw.length ? raw : field.en).filter((item) => item && item !== "TBD");
};

const services = ref<ServiceItem[]>(servicesData);
</script>
