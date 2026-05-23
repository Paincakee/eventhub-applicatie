<template>
    <Dialog
        v-model:visible="visible"
        modal
        :header="`Aanmelden voor ${event?.title ?? 'event'}`"
        :style="{ width: '32rem' }"
        :closable="!saving"
    >
        <form
            class="flex flex-column gap-3"
            @submit.prevent="submit"
        >
            <div class="flex flex-column gap-2">
                <label
                    class="text-900 font-medium"
                    for="register-name"
                >
                    Naam
                </label>
                <InputText
                    id="register-name"
                    v-model="form.name"
                    :invalid="!!errors.name"
                    autofocus
                />
                <small
                    v-if="errors.name"
                    class="text-red-500"
                >
                    {{ errors.name[0] }}
                </small>
            </div>

            <div class="flex flex-column gap-2">
                <label
                    class="text-900 font-medium"
                    for="register-email"
                >
                    Email
                </label>
                <InputText
                    id="register-email"
                    v-model="form.email"
                    type="email"
                    :invalid="!!errors.email"
                />
                <small
                    v-if="errors.email"
                    class="text-red-500"
                >
                    {{ errors.email[0] }}
                </small>
            </div>

            <div class="flex justify-content-end gap-2 mt-3">
                <Button
                    label="Annuleren"
                    outlined
                    severity="secondary"
                    type="button"
                    :disabled="saving"
                    @click="close"
                />
                <Button
                    label="Aanmelden"
                    severity="primary"
                    type="submit"
                    :loading="saving"
                />
            </div>
        </form>
    </Dialog>
</template>

<script setup>
import Register from '~/models/Register.js';

const props = defineProps({
    event: {
        type: Object,
        required: true,
    },
});

const emit = defineEmits(['registered']);

const visible = defineModel('visible', {
    type: Boolean,
    default: false,
});

const notification = useNotification();
const { user, isAuthenticated } = useSanctumAuth();

const saving = ref(false);
const errors = ref({});
const form = reactive({
    name: '',
    email: '',
});

const resetForm = () => {
    form.name = isAuthenticated.value ? user.value?.name ?? '' : '';
    form.email = isAuthenticated.value ? user.value?.email ?? '' : '';
    errors.value = {};
};

watch(visible, (open) => {
    if (open) {
        resetForm();
    }
});

const close = () => {
    visible.value = false;
};

const submit = () => {
    if (!props.event?.id) {
        return;
    }

    saving.value = true;
    errors.value = {};

    const registration = new Register();
    registration.event_id = props.event.id;
    registration.name = form.name;
    registration.email = form.email;
    registration.user_id = user.value?.id ?? null;

    registration
        .save()
        .then((result) => {
            notification.success('Je bent aangemeld voor dit event.');
            emit('registered', result);
            close();
        })
        .catch((err) => {
            if (err?.response?.status === 422) {
                errors.value = err.response.data?.errors ?? {};
                return;
            }

            notification.error(
                err?.response?.data?.message ??
                    'Er ging iets mis bij het aanmelden.'
            );
        })
        .finally(() => {
            saving.value = false;
        });
};
</script>
