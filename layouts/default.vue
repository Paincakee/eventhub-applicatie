<script setup>
const nuxtApp = useNuxtApp();
const toast = useToast();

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
    <NuxtLayout name="base">
        <slot />
        <Toast />

        <template #topbar-right>
            <MenuCompanySwitcher />
        </template>

        <template #global>
            <ConfirmDialog />
        </template>
    </NuxtLayout>
</template>
