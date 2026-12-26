import { createApp } from 'vue';
import './style.css';
import App from './App.vue';
import { createI18n } from 'vue-i18n';
import Aos from 'aos';
import 'aos/dist/aos.css';

import en from './locales/en.json';
import id from './locales/id.json';

const i18n = createI18n({
    legacy: false,
    locale: 'en',
    fallbackLocale: 'en',
    messages: { en, id },
});

const app = createApp(App);
app.use(i18n);
app.mount('#app');

Aos.init({
    once: true,
    duration: 600,
    easing: 'ease-out-cubic',
    offset: 60,
    disable: () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
});