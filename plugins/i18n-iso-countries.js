import countries from 'i18n-iso-countries';
import nl from 'i18n-iso-countries/langs/nl.json';

export default defineNuxtPlugin(() => {
    countries.registerLocale(nl);

    return {
        provide: {
            countries,
        },
    };
});
