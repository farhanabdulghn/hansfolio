<template>
    <section class="text-foreground mt-20 scroll-mt-24" id="certificates">
        <div class="px-4 xl:px-16">
            <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6" data-aos="fade-down">
                <div>
                    <p class="text-xs font-semibold uppercase tracking-[0.22em] text-primary mb-2">{{ t("kicker") }}</p>
                    <h2 class="text-4xl font-bold text-foreground">{{ t("title") }}</h2>
                </div>
                <div class="flex flex-wrap items-center gap-2">
                    <button
                        v-for="issuer in issuerOptions"
                        :key="issuer"
                        type="button"
                        class="px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                        :class="selectedIssuer === issuer
                            ? 'bg-linear-to-r from-primary to-secondary text-white border-transparent shadow-sm shadow-primary/25'
                            : 'bg-surface/70 text-foreground-muted border-surface-border hover:text-primary hover:border-primary/40'"
                        @click="selectedIssuer = issuer"
                    >
                        {{ issuer === 'all' ? t("filterAll") : issuer }}
                    </button>
                    <button
                        type="button"
                        class="ml-1 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border border-surface-border bg-surface/70 text-foreground-muted hover:text-foreground hover:border-primary/40 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                        @click="sortOrder = sortOrder === 'desc' ? 'asc' : 'desc'"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8"
                            stroke="currentColor" class="w-3.5 h-3.5" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round"
                                d="M3 7.5 7.5 3m0 0L12 7.5M7.5 3v13.5m13.5 0L16.5 21m0 0L12 16.5m4.5 4.5V7.5" />
                        </svg>
                        {{ sortOrder === 'desc' ? t("sortNewest") : t("sortOldest") }}
                    </button>
                </div>
            </div>
        </div>
        <ul class="px-4 xl:px-16 sm:py-8 grid grid-cols-1 gap-6 pt-6 sm:grid-cols-2 lg:grid-cols-3 md:gap-8">
            <li
                v-for="(certificate, index) in filteredCertificates"
                :key="certificate.id"
                data-aos="flip-up"
                :data-aos-delay="index * 80"
                class="glass-card flex items-start rounded-xl p-5 transition duration-200 hover:border-primary hover:shadow-primary/25 will-change-transform"
                :style="getTiltStyle(certificate.id)"
                @mousemove="(e) => onCardMove(e, certificate.id)"
                @mouseleave="() => onCardLeave(certificate.id)"
            >
                <div class="w-16 h-16 shrink-0 rounded-lg overflow-hidden bg-surface dark:bg-white border border-surface-border flex items-center justify-center">
                    <img
                        v-if="certificate.logo && !failedLogos[certificate.id]"
                        :src="certificate.logo"
                        :alt="certificate.issuer"
                        class="w-full h-full object-cover"
                        loading="lazy"
                        @error="onLogoError(certificate.id)"
                    />
                    <div
                        v-else
                        class="w-full h-full flex items-center justify-center bg-linear-to-br"
                        :class="issuerFallbackClass(certificate.issuer)"
                    >
                        <span class="text-white font-bold text-lg">{{ initials(certificate.issuer) }}</span>
                    </div>
                </div>
                <div class="pl-4 flex-1 min-w-0">
                    <h3 class="text-lg font-semibold text-foreground leading-snug">
                        {{ t(`certificates.${certificate.slug}.title`) }}
                    </h3>
                    <p class="text-foreground-muted text-sm">{{ certificate.issuer }}</p>
                    <p class="text-foreground-muted text-xs mt-1">
                        {{ t("issued") }} {{ t(`certificates.${certificate.slug}.issueDate`) }}
                    </p>
                    <p v-if="certificate.id" class="text-foreground-muted text-xs break-all">
                        {{ t("credentialId") }} {{ certificate.id }}
                    </p>
                    <a
                        v-if="certificate.credentialUrl"
                        :href="certificate.credentialUrl"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="inline-block mt-3 text-xs font-semibold px-4 py-1.5 rounded-full border border-primary text-primary hover:bg-primary hover:text-white transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                        {{ t("showCredential") }}
                    </a>
                </div>
            </li>
        </ul>
    </section>
</template>

<script setup lang="ts">
import { computed, nextTick, reactive, ref, watch } from "vue";
import Aos from "aos";
import { useSectionT } from "@/composables/useSectionT";

const t = useSectionT("certificateSection");

const logoBase = "/hansfolio/assets/icons";

const certificates = ref([
    {
        id: "f886ce0f-69f8-48ad-ae2f-de3e2498aaea",
        issuer: "Aestech",
        logo: `${logoBase}/companies/aestech.webp`,
        credentialUrl:
            "https://cert.aestech.co.id/f886ce0f-69f8-48ad-ae2f-de3e2498aaea?sig=CsuIZTFUpbR2-QtYorISscv5fL0XpgPRB1MS51sO55c",
        slug: "engineeringAward",
        sortDate: "2026-07-04",
    },
    {
        id: "7cebc2f7-1a70c0-dcf4-56-08ae66c0bb3f",
        issuer: "tixu.ai",
        logo: "",
        credentialUrl:
            "https://tixu.ai/certificate/7cebc2f7-1a70c0-dcf4-56-08ae66c0bb3f",
        slug: "claudeVibeCoding",
        sortDate: "2026-07-03",
    },
    {
        id: "53cd0974-1a70c0-de5e-55-b398aa46cdbf",
        issuer: "tixu.ai",
        logo: "",
        credentialUrl:
            "https://tixu.ai/certificate/53cd0974-1a70c0-de5e-55-b398aa46cdbf",
        slug: "claudeAdvancedWorkflows",
        sortDate: "2026-07-02",
    },
    {
        id: "5ce75fbc-1a70c0-fad3-50-c4a69d0a2645",
        issuer: "tixu.ai",
        logo: "",
        credentialUrl:
            "https://tixu.ai/certificate/5ce75fbc-1a70c0-fad3-50-c4a69d0a2645",
        slug: "claudeCertification",
        sortDate: "2026-07-01",
    },
]);

const selectedIssuer = ref<string>("all");
const sortOrder = ref<"desc" | "asc">("desc");

const issuerOptions = computed(() => {
    const unique = Array.from(new Set(certificates.value.map((c) => c.issuer)));
    return ["all", ...unique];
});

const filteredCertificates = computed(() => {
    const list =
        selectedIssuer.value === "all"
            ? [...certificates.value]
            : certificates.value.filter((c) => c.issuer === selectedIssuer.value);
    return list.sort((a, b) =>
        sortOrder.value === "desc"
            ? b.sortDate.localeCompare(a.sortDate)
            : a.sortDate.localeCompare(b.sortDate),
    );
});

watch([selectedIssuer, sortOrder], async () => {
    await nextTick();
    Aos.refresh();
});

const failedLogos = reactive<Record<string, boolean>>({});
const onLogoError = (id: string) => {
    failedLogos[id] = true;
};

interface TiltState {
    rotateX: number;
    rotateY: number;
}

const cardTilts = reactive<Record<string, TiltState>>({});

const onCardMove = (event: MouseEvent, id: string) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const target = event.currentTarget as HTMLElement | null;
    if (!target) return;
    const rect = target.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    cardTilts[id] = {
        rotateX: (0.5 - y) * 10,
        rotateY: (x - 0.5) * 10,
    };
};

const onCardLeave = (id: string) => {
    cardTilts[id] = { rotateX: 0, rotateY: 0 };
};

const getTiltStyle = (id: string) => {
    const tilt = cardTilts[id];
    if (!tilt || (tilt.rotateX === 0 && tilt.rotateY === 0)) {
        return { transform: "perspective(800px) rotateX(0deg) rotateY(0deg)" };
    }
    return {
        transform: `perspective(800px) rotateX(${tilt.rotateX.toFixed(2)}deg) rotateY(${tilt.rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`,
    };
};

const issuerFallbackClasses: Record<string, string> = {
    "tixu.ai": "from-cyan-500 to-violet-600",
};

const issuerFallbackClass = (issuer: string): string =>
    issuerFallbackClasses[issuer] ?? "from-primary to-secondary";

const initials = (name: string): string => {
    if (!name) return "?";
    return name
        .trim()
        .split(/\s+/)
        .map((word) => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();
};
</script>
