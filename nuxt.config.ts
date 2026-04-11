// https://nuxt.com/docs/api/configuration/nuxt-config
import pkg from './package.json';
import EventHubTheme from './themes/theme';

export default defineNuxtConfig({
    compatibilityDate: '2025-09-09',
    devtools: { enabled: true },
    extends: ['@archin/base-kit-layer'],
    plugins: ['~/plugins/i18n-iso-countries.js'],
    modules: [
        '@nuxt/eslint',
        'nuxt-auth-sanctum',
        '@nuxtjs/i18n',
        '@nuxtjs/google-fonts',
        '@vesp/nuxt-fontawesome',
        '@primevue/nuxt-module',
        '@pinia/nuxt',
        'dayjs-nuxt',
        'nuxt-lodash',
    ],
    nitro: {
        devProxy: {
            host: 'localhost',
        },
    },
    imports: {
        dirs: ['composables/**', 'constants/**', 'models/**', 'utils/**'],
    },
    runtimeConfig: {
        // Keys within public, will be exposed to the client-side
        public: {
            app: {
                name: 'Eventhub',
                version: pkg.version,
                url: process.env.NUXT_PUBLIC_APP_URL || '',
            },
            // https://manchenkoff.gitbook.io/nuxt-auth-sanctum/usage/configuration#runtimeconfig
            sanctum: {
                baseUrl: '', // Laravel API
            },
        },
    },
    sanctum: {
        redirectIfUnauthenticated: true,
        endpoints: {
            login: '/auth/login',
            logout: '/auth/logout',
            user: '/auth/user',
        },
        redirect: {
            onLogin: '/',
            onLogout: '/login',
            onAuthOnly: '/login',
            onGuestOnly: '/',
        },
        globalMiddleware: {
            enabled: true,
        },
    },
    primevue: {
        options: {
            ripple: true,
            theme: EventHubTheme,
            zIndex: {
                overlay: 1200,
            },
        },
    },
    css: [
        '#layers/encore-base-kit-layer/assets/scss/themes/default/theme.scss',
        '/assets/scss/themes/eventhub/theme.scss',
    ],
    i18n: {
        bundle: {
            optimizeTranslationDirective: false,
        },
    },
    fontawesome: {
        proIcons: {
            light: ['envelope', 'key', 'search'],
            regular: [
                'angle-down',
                'user',
                'user-slash',
                'building',
                'box-archive',
                'pencil',
                'trash-alt',
                'plus',
                'arrow-left',
                'filters',
                'info-circle',
                'times',
                'users',
                'save',
                'sign-out',
                'booth-curtain',
                'file-lines',
                'gear',
                'receipt',
                'clothes-hanger',
                'triangle-exclamation',
                'bell',
                'print',
                'arrows-rotate',
                'arrow-right-arrow-left',
                'truck',
                'check',
                'file-invoice',
                'paper-plane',
                'download',
                'chevron-down',
                'arrow-rotate-left',
                'copy',
                'list',
                'table',
                'bars',
                'conveyor-belt',
            ],
            solid: ['caret-down'],
            duotone: ['spinner-third'],
        },
    },
    lodash: {
        prefix: 'use',
        prefixSkip: false,
        upperAfterPrefix: true,
    },
});
