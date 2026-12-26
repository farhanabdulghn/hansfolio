import { useI18n } from 'vue-i18n';

export function useSectionT(section: string) {
    const { t } = useI18n();
    return (key: string, params?: Record<string, unknown>): string => {
        const path = `${section}.${key}`;
        return params ? t(path, params) : t(path);
    };
}
