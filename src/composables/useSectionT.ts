import { useI18n } from 'vue-i18n';

export function useSectionT(section: string) {
    const { t } = useI18n();
    return (key: string): string => t(`${section}.${key}`);
}
