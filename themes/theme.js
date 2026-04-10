import { definePreset } from '@primevue/themes';
import Aura from '@primevue/themes/aura';

const preset = definePreset(Aura, {
    primitive: {
        eventhubIndigo: {
            5: '#F5F4FF',
            50: '#EEEDFE',
            100: '#D5D3FC',
            200: '#B0ACF9',
            300: '#8B84F5',
            400: '#6C63F0',
            500: '#4F46E5',
            600: '#453DCE',
            700: '#3B33B3',
            800: '#302998',
            900: '#251F7D',
            950: '#1A1556',
        },
        eventhubViolet: {
            5: '#FAF5FF',
            50: '#F3EAFF',
            100: '#E2CCFF',
            200: '#C999FF',
            300: '#A966F5',
            400: '#8F4CE8',
            500: '#7C3AED',
            600: '#6D31D4',
            700: '#5E28BB',
            800: '#4E1FA2',
            900: '#3E1789',
            950: '#2E0F70',
        },
        eventhubSlate: {
            50: '#F8FAFC',
            100: '#F1F5F9',
            200: '#E2E8F0',
            300: '#CBD5E1',
            400: '#94A3B8',
            500: '#475569',
            600: '#3E4A5C',
            700: '#334155',
            800: '#1E293B',
            900: '#0F172A',
        },
        eventhubAmber: {
            50: '#FFFBEB',
            100: '#FEF3C7',
            200: '#FDE68A',
            300: '#FCD34D',
            400: '#FBBF24',
            500: '#F59E0B',
            600: '#D97706',
            700: '#B45309',
            800: '#92400E',
            900: '#78350F',
        },
    },
    semantic: {
        primary: {
            hover: '#3B33B3',
            color: {
                hover: '#3B33B3',
                hover30: '#8B84F5',
            },
            5: '{eventhubIndigo.5}',
            50: '{eventhubIndigo.50}',
            100: '{eventhubIndigo.100}',
            200: '{eventhubIndigo.200}',
            300: '{eventhubIndigo.300}',
            400: '{eventhubIndigo.400}',
            500: '{eventhubIndigo.500}',
            600: '{eventhubIndigo.600}',
            700: '{eventhubIndigo.700}',
            800: '{eventhubIndigo.800}',
            900: '{eventhubIndigo.900}',
            950: '{eventhubIndigo.950}',
        },
        secondary: {
            color: '{eventhubViolet.500}',
            hover: '{eventhubViolet.700}',
        },
        colorScheme: {
            primary: {
                color: '{eventhubIndigo.500}',
                hoverColor: '{eventhubIndigo.700}',
                activeColor: '{eventhubIndigo.800}',
            },
            secondary: {
                color: '{eventhubViolet.500}',
                hoverColor: '{eventhubViolet.700}',
                activeColor: '{eventhubViolet.800}',
            },
        },
    },
    css: {
        '--p-primary-rgb': '79, 70, 229',
        '--p-font-family':
            "'Hanken Grotesk', 'HK Grotesk', 'Segoe UI', sans-serif",
        '--eventhub-brand-primary': '#4F46E5',
        '--eventhub-brand-secondary': '#7C3AED',
        '--eventhub-brand-support': '#475569',
        '--eventhub-brand-accent': '#F59E0B',
    },
});

export default {
    preset,
    options: {
        darkModeSelector: '',
    },
};
