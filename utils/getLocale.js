export const getLocale = () => {
    const { $i18n } = useNuxtApp();
    return $i18n.locale;
};
