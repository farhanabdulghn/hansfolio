<template>
    <section class="text-foreground mt-20 scroll-mt-24" id="skills">
        <div class="px-4 xl:px-16 mb-6" data-aos="fade-down">
            <p class="text-xs font-semibold uppercase tracking-[0.22em] text-primary mb-2">{{ t("kicker") }}</p>
        </div>
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start px-4 xl:px-16">
            <!-- Skills grouped by category with icons (replacing subjective percentages) -->
            <div class="lg:col-span-5" data-aos="fade-right">
                <h2 class="text-4xl font-bold text-foreground mb-8">
                    {{ t("titleSkill[0]") }}
                    <span class="text-transparent bg-clip-text bg-linear-to-r from-primary to-secondary">
                        {{ t("titleSkill[1]") }}
                    </span>
                </h2>
                <div class="space-y-6">
                    <div
                        v-for="group in skillGroups"
                        :key="group.categoryKey"
                        class="glass-card rounded-2xl p-5"
                    >
                        <h3 class="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-4">
                            {{ t(`skillCategories.${group.categoryKey}`) }}
                        </h3>
                        <ul class="flex flex-wrap gap-2.5">
                            <li
                                v-for="skill in group.items"
                                :key="skill.name"
                                class="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-surface-hover/80 border border-surface-border text-sm font-medium text-foreground transition-all duration-200 hover:border-primary/50 hover:-translate-y-0.5"
                            >
                                <span
                                    class="w-4 h-4 shrink-0 flex items-center justify-center"
                                    :style="{ color: skill.color }"
                                    aria-hidden="true"
                                >
                                    <!-- Dart -->
                                    <svg v-if="skill.icon === 'dart'" viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4">
                                        <path d="M4.105 4.105S9.158 1.58 11.684.316a3.079 3.079 0 0 1 1.481-.315c.766.047 1.677.788 1.677.788L24 9.948v9.789h-4.263V24H9.789l-9-9C.303 14.5 0 13.795 0 13.105c0-.319.18-.818.316-1.105l3.789-7.895z" />
                                    </svg>
                                    <!-- Flutter -->
                                    <svg v-else-if="skill.icon === 'flutter'" viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4">
                                        <path d="M14.314 0L2.3 12 6 15.7 21.684.013h-7.357zm.014 11.072L7.857 17.53l6.47 6.47H21.7l-6.46-6.468 6.46-6.46h-7.37z" />
                                    </svg>
                                    <!-- Vue -->
                                    <svg v-else-if="skill.icon === 'vue'" viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4">
                                        <path d="M24 1.61h-9.94L12 5.16 9.94 1.61H0l12 20.78zM12 14.08 5.16 2.23h4.43L12 6.41l2.41-4.18h4.43z" />
                                    </svg>
                                    <!-- HTML5 -->
                                    <svg v-else-if="skill.icon === 'html'" viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4">
                                        <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z" />
                                    </svg>
                                    <!-- JS -->
                                    <svg v-else-if="skill.icon === 'js'" viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4">
                                        <path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z" />
                                    </svg>
                                    <!-- PHP -->
                                    <svg v-else-if="skill.icon === 'php'" viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4">
                                        <path d="M12 5.333c-6.627 0-12 2.985-12 6.667s5.373 6.667 12 6.667 12-2.985 12-6.667S18.627 5.333 12 5.333zm-4.11 9.092l.944-4.862H7.03l.237-1.224h3.25c1.19 0 1.728.613 1.517 1.703-.209 1.08-.955 1.737-2.185 1.737H8.83l-.504 2.646H7.89zm4.426-1.91l.657-3.385h1.212l-.332 1.707h.966c.96 0 1.394.498 1.213 1.425l-.362 1.874h-1.225l.32-1.646c.083-.42-.087-.627-.505-.627h-.69l-.435 2.273H11.9l.416-1.621zm5.702 1.91l.945-4.862H17.16l.237-1.224h3.25c1.19 0 1.728.613 1.517 1.703-.209 1.08-.955 1.737-2.185 1.737h-1.019l-.504 2.646h-.438z" />
                                    </svg>
                                    <!-- Generic code / architecture -->
                                    <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="m17.25 6.75 4.5 5.25-4.5 5.25m-10.5 0L2.25 12l4.5-5.25m7.5-3-4.5 16.5" />
                                    </svg>
                                </span>
                                <span>{{ skill.name }}</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            <!-- Work Experience Vertical Timeline -->
            <div class="lg:col-span-7" data-aos="fade-left">
                <h2 class="text-4xl font-bold text-foreground mb-8">
                    {{ t("titleExperience") }}
                </h2>
                <div class="relative pl-8 sm:pl-10 space-y-6">
                    <!-- Vertical gradient line -->
                    <div
                        class="absolute left-3 sm:left-4 top-2 bottom-2 w-0.5 bg-linear-to-b from-primary via-secondary to-accent opacity-45"
                        aria-hidden="true"
                    ></div>

                    <a
                        v-for="experience in experiences"
                        :key="experience.company"
                        :href="experience.url"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="group relative block glass-card rounded-2xl p-4 sm:p-5 transition-all duration-200 hover:border-primary/60 hover:shadow-lg hover:shadow-primary/15 hover:translate-x-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                        <!-- Timeline node dot -->
                        <span
                            class="absolute -left-[25px] sm:-left-[30px] top-6 w-3.5 h-3.5 rounded-full bg-linear-to-br from-primary to-secondary ring-4 ring-background shadow-md shadow-primary/30 transition-transform duration-200 group-hover:scale-125"
                            aria-hidden="true"
                        ></span>

                        <div class="flex flex-col sm:flex-row sm:items-center gap-4">
                            <div
                                class="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-surface dark:bg-white border border-surface-border flex items-center justify-center shrink-0"
                            >
                                <img
                                    :src="experience.logo"
                                    :alt="experience.company"
                                    loading="lazy"
                                    class="w-full h-full object-cover"
                                />
                            </div>
                            <div class="flex-1 min-w-0">
                                <span
                                    class="inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full bg-primary/10 text-primary mb-2"
                                >
                                    {{ t(`periods.${experience.logoSlug}`) }}
                                </span>
                                <h3
                                    class="text-lg sm:text-xl font-bold text-foreground group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-linear-to-r group-hover:from-primary group-hover:to-secondary transition-colors"
                                >
                                    {{ t(`roles.${experience.roleKey}`) }}
                                </h3>
                                <p class="text-sm text-foreground-muted mt-0.5">{{ experience.company }}</p>
                            </div>
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke-width="1.8"
                                stroke="currentColor"
                                class="w-4 h-4 text-foreground-muted group-hover:text-primary transition-colors hidden sm:block shrink-0"
                                aria-hidden="true"
                            >
                                <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                            </svg>
                        </div>
                    </a>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useSectionT } from "@/composables/useSectionT";

const t = useSectionT("experienceAndSkillSection");

interface SkillItem {
    name: string;
    icon: "dart" | "flutter" | "vue" | "html" | "js" | "php" | "code";
    color: string;
}

interface SkillGroup {
    categoryKey: "languages" | "frameworks" | "tools";
    items: SkillItem[];
}

interface Experience {
    roleKey: string;
    company: string;
    logoSlug: string;
    logo: string;
    url: string;
}

interface BuildExperienceParams {
    roleKey: string;
    company: string;
    logoSlug: string;
    linkedinSlug: string;
}

const skillGroups: SkillGroup[] = [
    {
        categoryKey: "languages",
        items: [
            { name: "Dart", icon: "dart", color: "#0175C2" },
            { name: "JavaScript", icon: "js", color: "#EAB308" },
            { name: "HTML & CSS", icon: "html", color: "#E34F26" },
            { name: "PHP", icon: "php", color: "#777BB4" },
        ],
    },
    {
        categoryKey: "frameworks",
        items: [
            { name: "Flutter", icon: "flutter", color: "#02569B" },
            { name: "Vue.js", icon: "vue", color: "#41B883" },
            { name: "Riverpod & BLoC", icon: "code", color: "#8B5CF6" },
            { name: "Clean Architecture", icon: "code", color: "#F97316" },
        ],
    },
    {
        categoryKey: "tools",
        items: [
            { name: "REST API", icon: "code", color: "#06B6D4" },
            { name: "Firebase", icon: "code", color: "#F59E0B" },
            { name: "Git & GitHub", icon: "code", color: "#EC4899" },
            { name: "Android / Google TV", icon: "code", color: "#10B981" },
        ],
    },
];

const logoBase = "/hansfolio/assets/icons/companies";
const linkedinBase = "https://www.linkedin.com/company";

const buildExperience = ({
    roleKey,
    company,
    logoSlug,
    linkedinSlug,
}: BuildExperienceParams): Experience => ({
    roleKey,
    company,
    logoSlug,
    logo: `${logoBase}/${logoSlug}.webp`,
    url: `${linkedinBase}/${linkedinSlug}/`,
});

const experiences = ref([
    buildExperience({
        roleKey: "mobileDeveloper",
        company: "PT Mitra Cerdas Nusantara",
        logoSlug: "mcn",
        linkedinSlug: "pt-m-c-n",
    }),
    buildExperience({
        roleKey: "mobileDeveloper",
        company: "Kabayan Consulting",
        logoSlug: "kabayan",
        linkedinSlug: "kabayan-consulting",
    }),
    buildExperience({
        roleKey: "mobileDeveloper",
        company: "PT. Aesthetic Teknologi Indonesia",
        logoSlug: "aestech",
        linkedinSlug: "aestech-official",
    }),
    buildExperience({
        roleKey: "mobileDeveloper",
        company: "PT. Ruang Konsul Indonesia",
        logoSlug: "konsulin",
        linkedinSlug: "pt-ruang-konsul-indonesia",
    }),
    buildExperience({
        roleKey: "fullstackDeveloperIntern",
        company: "PT. Bejana Investidata Globalindo",
        logoSlug: "bigio",
        linkedinSlug: "bejanainovasi",
    }),
]);
</script>
