// Added a helper to be able to use i18n outside nuxt instance.
export const $t = (key, params) => {
    const { $i18n } = useNuxtApp();

    return $i18n.t(key, params);
};
