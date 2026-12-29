<template>
    <section class="text-foreground mt-24 sm:mt-28 scroll-mt-24" id="certificates">
        <div class="px-4 xl:px-16">
            <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6" data-aos="fade-down">
                <div>
                    <p class="text-xs font-semibold uppercase tracking-[0.22em] text-foreground-muted mb-2">{{ t("kicker") }}</p>
                    <h2 class="text-4xl sm:text-5xl font-bold tracking-tight text-foreground">{{ t("title") }}</h2>
                </div>
                <div class="flex flex-wrap items-center gap-2">
                    <button
                        v-for="issuer in issuerOptions"
                        :key="issuer"
                        type="button"
                        class="px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
                        :class="selectedIssuer === issuer
                            ? 'bg-foreground text-background border-foreground'
                            : 'bg-surface text-foreground-muted border-surface-border hover:text-foreground hover:border-foreground/30'"
                        @click="selectedIssuer = issuer"
                    >
                        {{ issuer === 'all' ? t("filterAll") : issuer }}
                    </button>
                    <button
                        type="button"
                        class="ml-1 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border border-surface-border bg-surface/70 text-foreground-muted hover:text-foreground hover:border-primary/40 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                        @click="sortOrder = sortOrder === 'desc' ? 'asc' : 'desc'"
                    >
                        <PhArrowsDownUp class="w-3.5 h-3.5" weight="bold" aria-hidden="true" />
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
                    <h3 class="text-lg font-semibold text-foreground leading-snug break-words">
                        {{ t(`certificates.${certificate.slug}.title`) }}
                    </h3>
                    <p class="text-foreground-muted text-sm">{{ certificate.issuer }}</p>
                    <p class="text-foreground-muted text-xs mt-1">
                        {{ t("issued") }} {{ t(`certificates.${certificate.slug}.issueDate`) }}
                        <template v-if="isFilled(certificate.expiryDate)">
                            <span aria-hidden="true"> &bull; </span>{{ certificate.expiryDate }}
                        </template>
                    </p>
                    <p v-if="certificate.id" class="text-foreground-muted text-xs break-all">
                        {{ t("credentialId") }} {{ certificate.id }}
                    </p>
                    <div v-if="filledSkills(certificate.skills).length" class="flex flex-wrap gap-1.5 mt-2">
                        <span
                            v-for="skill in filledSkills(certificate.skills)"
                            :key="skill"
                            class="text-[11px] font-medium px-2 py-0.5 rounded-full bg-surface-hover border border-surface-border text-foreground-muted"
                        >
                            {{ skill }}
                        </span>
                    </div>
                    <img
                        v-if="isFilled(certificate.thumbnail)"
                        :src="certificate.thumbnail"
                        :alt="t(`certificates.${certificate.slug}.title`)"
                        loading="lazy"
                        class="mt-3 w-full h-28 object-cover rounded-lg border border-surface-border"
                    />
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
import { PhArrowsDownUp } from "@phosphor-icons/vue";
import Aos from "aos";
import { useSectionT } from "@/composables/useSectionT";
import { certificatesData, type Certificate } from "@/data/certificates";

const t = useSectionT("certificateSection");

const isFilled = (value?: string): boolean => Boolean(value && value !== "TBD");
const filledSkills = (skills?: string[]): string[] =>
    (skills ?? []).filter((skill) => skill && skill !== "TBD");

const certificates = ref<Certificate[]>(certificatesData);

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
