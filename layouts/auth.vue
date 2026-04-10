<script setup>
const runtimeConfig = useRuntimeConfig();
const nuxtApp = useNuxtApp();
const toast = useToast();

useHead({
    titleTemplate: (titleChunk) => {
        return titleChunk && titleChunk !== runtimeConfig.public.app.name
            ? `${titleChunk} - ${runtimeConfig.public.app.name}`
            : runtimeConfig.public.app.name;
    },
});

console.log(
    '%c' +
        runtimeConfig.public.app.name +
        '\r\n' +
        '%cVersion: %c' +
        runtimeConfig.public.app.version +
        '\r\n' +
        '%cAPI URL: %c' +
        runtimeConfig.public.sanctum.baseUrl +
        '\r\n' +
        '%cOntwikkeld door: %cEncore Digital Agency%c - %chttps://encore.nl/',
    'color: #806c00; font-weight: bold; font-size: 1.3em;',
    'color: #666',
    'color: #FFFFFF;',
    'color: #666',
    'color: #FFFFFF;',
    'color: #333',
    'color: #880DD5; font-weight: bold',
    'color: #333',
    'color: #00f; text-decoration: underline;'
);

/**
 * Handle notifications.
 * Store the unsubscribe function so we can clean up when the layout unmounts,
 * preventing duplicate toasts when navigating between layouts.
 */
let unsubscribeNotification;
onMounted(() => {
    unsubscribeNotification = nuxtApp.hook(
        'notifications:notification',
        (payload) => {
            toast.add(payload);
        }
    );
});
onUnmounted(() => {
    unsubscribeNotification?.();
});
</script>

<template>
    <div id="layout">
        <Title>
            {{ runtimeConfig.public.app.name }}
        </Title>

        <Toast />

        <slot />
    </div>
</template>
