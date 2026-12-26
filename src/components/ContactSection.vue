<template>
    <section class="text-foreground mt-20 overflow-hidden scroll-mt-24" id="contact">
        <div class="px-4 xl:pl-16 mb-4" data-aos="fade-down">
            <p class="text-xs font-semibold uppercase tracking-[0.22em] text-primary mb-2">{{ t("kicker") }}</p>
            <h2 class="text-4xl font-bold text-foreground text-left">{{ t("title") }}</h2>
        </div>
        <div class="grid md:grid-cols-2 gap-4 relative px-4 xl:px-16 mt-8 items-center" data-aos="zoom-in-up">
            <div>
                <p class="text-foreground-muted">
                    {{ t("desc") }}
                </p>
                <div v-for="contact in contacts" :key="contact.id" class="col-lg-4 col-mb-4 mb-lg-0 mt-5 mr-8">
                    <a :href="contact.url" target="_blank" rel="noopener noreferrer"
                        class="flex mb-10 items-center transition transform hover:scale-[1.02] hover:shadow-lg hover:bg-surface/80 rounded-xl p-4">
                        <div class="w-12 h-12 shrink-0 flex items-center justify-center rounded-full bg-surface/80 backdrop-blur-md border border-surface-border text-foreground transition transform hover:scale-110">
                            <SocialIcon :icon="contact.id" size-class="w-6 h-6" />
                        </div>
                        <div class="ml-5 text-foreground">
                            <h4 class="font-medium">{{ contact.label }}</h4>
                            <p class="text-foreground-muted text-sm">{{ contact.handle }}</p>
                        </div>
                    </a>
                </div>
            </div>
            <div
                class="glass-card w-full rounded-xl overflow-hidden p-2">
                <form class="flex flex-col p-4" data-aos="zoom-in-up" @submit.prevent="sendMessage">
                    <div class="mb-6">
                        <label for="email" class="text-foreground block mb-2 text-sm font-medium">{{
                            t("form.emailLabel") }}</label>
                        <input type="email" id="email" v-model="form.email"
                            autocomplete="email"
                            :aria-invalid="Boolean(emailError)"
                            :aria-describedby="emailError ? 'email-error' : undefined"
                            @input="emailError = ''"
                            class="bg-background placeholder-foreground-muted/70 text-foreground text-sm rounded-lg block w-full p-2.5 border border-surface-border focus:border-primary focus:outline-hidden focus-visible:ring-2 focus-visible:ring-primary/40 transition"
                            :class="emailError ? 'border-red-500' : ''"
                            :placeholder="t('form.emailPlaceholder')" name="email" required>
                        <p v-if="emailError" id="email-error" class="mt-1.5 text-xs text-red-500" role="alert">
                            {{ emailError }}
                        </p>
                    </div>
                    <div class="mb-6">
                        <label for="subject" class="text-foreground block mb-2 text-sm font-medium">{{
                            t("form.subjectLabel") }}</label>
                        <input type="text" id="subject" v-model="form.subject"
                            class="bg-background placeholder-foreground-muted/70 text-foreground text-sm rounded-lg block w-full p-2.5 border border-surface-border focus:border-primary focus:outline-hidden focus-visible:ring-2 focus-visible:ring-primary/40 transition"
                            :placeholder="t('form.subjectPlaceholder')" name="subject">
                    </div>
                    <div class="mb-6">
                        <label for="message" class="text-foreground block mb-2 text-sm font-medium">{{
                            t("form.messageLabel") }}</label>
                        <textarea id="message" v-model="form.message" rows="4"
                            class="bg-background placeholder-foreground-muted/70 text-foreground text-sm rounded-lg block w-full p-2.5 border border-surface-border focus:border-primary focus:outline-hidden focus-visible:ring-2 focus-visible:ring-primary/40 transition"
                            :placeholder="t('form.messagePlaceholder')" name="message" required></textarea>
                    </div>
                    <div
                        v-if="showSuccess"
                        role="status"
                        aria-live="polite"
                        class="mb-5 flex items-center gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-300"
                    >
                        <PhCheckCircle class="w-5 h-5 shrink-0" weight="fill" aria-hidden="true" />
                        <span>{{ t("form.successMessage") }}</span>
                    </div>
                    <button type="submit"
                        class="btn-shine z-1 w-full px-6 md:px-7 py-3 rounded-full flex items-center justify-center gap-2 text-white bg-linear-to-r from-primary to-secondary shadow-lg shadow-primary/30 border-2 border-transparent transition hover:brightness-110 hover:shadow-primary/50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background">
                        <PhPaperPlaneTilt class="w-4 h-4" weight="bold" aria-hidden="true" />
                        <span>{{ t("form.submit") }}</span>
                    </button>
                    <a :href="mailtoHref"
                        class="mt-3 text-center text-xs text-foreground-muted hover:text-primary underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded">
                        {{ t("form.mailtoFallback") }}
                    </a>
                </form>
            </div>
            <div
                class="absolute -top-16 left-0 h-32 w-48 sm:h-40 sm:w-64 md:h-48 md:w-80 -z-10 pointer-events-none rounded-full bg-linear-to-tr from-accent-800 to-primary opacity-25 blur-2xl">
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, reactive, ref } from 'vue';
import { PhCheckCircle, PhPaperPlaneTilt } from '@phosphor-icons/vue';
import { useSectionT } from '@/composables/useSectionT';
import { buildGmailUrl, CONTACT_EMAIL, contactSocials } from '@/data/socials';
import SocialIcon from './SocialIcon.vue';

const t = useSectionT('contactSection');

interface ContactForm {
    email: string;
    subject: string;
    message: string;
}

const myEmail = CONTACT_EMAIL;

const contacts = contactSocials;

const form = reactive<ContactForm>({ email: '', subject: '', message: '' });
const emailError = ref('');
const showSuccess = ref(false);
let successTimer: ReturnType<typeof setTimeout> | null = null;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const mailtoHref = computed(() => {
    const subject = form.subject || t('form.defaultSubject', { email: form.email || 'visitor' });
    const body = form.email
        ? `${t('form.fromLabel')}: ${form.email}\n\n${form.message}`
        : form.message;
    const params = new URLSearchParams({ subject, body });
    return `mailto:${myEmail}?${params.toString()}`;
});

const sendMessage = (): void => {
    if (!emailPattern.test(form.email.trim())) {
        emailError.value = t('form.invalidEmail');
        return;
    }

    emailError.value = '';
    const body = `${t('form.fromLabel')}: ${form.email.trim()}\n\n${form.message.trim()}`;
    const url = buildGmailUrl({
        to: myEmail,
        subject: form.subject.trim() || t('form.defaultSubject', { email: form.email.trim() }),
        body,
    });
    window.open(url, '_blank', 'noopener,noreferrer');

    showSuccess.value = true;
    form.email = '';
    form.subject = '';
    form.message = '';

    if (successTimer) clearTimeout(successTimer);
    successTimer = setTimeout(() => {
        showSuccess.value = false;
    }, 5000);
};

onBeforeUnmount(() => {
    if (successTimer) clearTimeout(successTimer);
});
</script>