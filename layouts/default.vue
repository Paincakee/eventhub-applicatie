<script setup>
const nuxtApp = useNuxtApp();
const toast = useToast();
const { initialize } = useEntityModal();

initialize(getFormComponentMap());

/**
 * Handle notifications.
 */
onMounted(() => {
    nuxtApp.hook('notifications:notification', (payload) => {
        toast.add(payload);
    });
});
</script>
<template>
    <NuxtLayout name="base">
        <slot />
        <Toast />

        <template #global>
            <ConfirmDialog />
        </template>
    </NuxtLayout>
</template>
