<script setup>
const { t } = useI18n();

definePageMeta({
    layout: 'auth',
    sanctum: {
        guestOnly: true,
    },
});

useSeoMeta({
    title: t('auth.login.title'),
});
</script>

<template>
    <div class="flex justify-content-center align-items-center h-screen">
        <AuthLoginForm />
    </div>
</template>
