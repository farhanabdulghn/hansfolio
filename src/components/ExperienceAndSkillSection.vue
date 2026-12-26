<template>
    <section class="text-foreground mt-20" id="skills">
        <div class="relative right-0 top-[110rem] h-full w-full justify-end pointer-events-none">
            <span class="flex opacity-20">
                <span class="w-16 h-32 rounded-full flex bg-primary blur-2xl"></span>
                <span class="w-16 h-32 rounded-full flex bg-secondary blur-2xl mt-14"></span>
            </span>
        </div>
        <div class="md:grid md:grid-cols-2 gap-8 items-center py-8 px-4 xl:gap-16 xl:px-16">
            <div class="mt-4 md:mt-0 text-left flex flex-col z-10 h-full w-[80%]">
                <h2 class="text-4xl font-bold text-foreground text-left mb-4" data-aos="fade-up">
                    {{ t("titleSkill[0]") }}
                    <span class="text-transparent bg-clip-text bg-linear-to-r from-primary to-secondary">{{
                        t("titleSkill[1]") }}</span>
                </h2>
                <div class="mt-8" v-for="skill in skills" :key="skill.name">
                    <div class="flex items-end justify-between" data-aos="fade-right">
                        <h4 class="font-semibold uppercase text-foreground">
                            {{ skill.name }}
                        </h4>
                        <h3 class="text-2xl font-bold text-foreground">{{ skill.width }}</h3>
                    </div>
                    <div class="mt-2 h-1.5 w-full bg-surface-hover rounded-full overflow-hidden">
                        <div class="h-full rounded-full bg-linear-to-r from-primary to-secondary" :style="{ width: skill.width }"></div>
                    </div>
                </div>
            </div>
            <div data-aos="flip-left">
                <h2 class="text-4xl font-bold text-foreground text-left mb-8 md:text-center md:mt-0 mt-8">
                    {{ t("titleExperience") }}
                </h2>
                <div class="space-y-8 py-8" data-aos="fade-left">
                    <a v-for="(experience, index) in experiences" :key="experience.company" :href="experience.url"
                        target="_blank" rel="noopener noreferrer"
                        class="glass-card flex items-center rounded-xl p-4 transition hover:border-primary hover:shadow-primary/25 hover:scale-[1.02] duration-200">
                        <div class="w-1/4 flex justify-center">
                            <div
                                class="w-32 h-32 rounded-lg overflow-hidden bg-surface dark:bg-white border border-surface-border flex items-center justify-center shrink-0">
                                <img :src="experience.logo" :alt="experience.company"
                                    class="w-full h-full object-cover" />
                            </div>
                        </div>
                        <div class="w-3/4 pl-4">
                            <h3
                                class="text-2xl font-semibold uppercase text-transparent bg-clip-text bg-linear-to-r from-primary to-secondary">
                                {{ t(`roles.${experience.roleKey}`) }}
                            </h3>
                            <p class="text-foreground">{{ experience.company }}</p>
                            <p class="text-foreground-muted">
                                {{ t(`periods.${experience.logoSlug}`) }}
                            </p>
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

const skills = ref([
    { name: "Dart", width: "98%" },
    { name: "HTML & CSS", width: "85%" },
    { name: "JavaScript", width: "70%" },
    { name: "PHP", width: "60%" },
]);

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
