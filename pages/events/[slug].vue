<template>
    <SkeletonsEventSkeleton v-if="loading"/>

    <Card v-else class="h-full overflow-hidden border-1 surface-border shadow-1 w-50" >
        <template #header>
            <img
                alt="event header"
                class="w-full block border-round-xl"
                height="50%"
                :src="imageUrl"
            />
        </template>

        <template #content>
            <div class="flex flex-column gap-3">
                <div class="flex flex-wrap gap-2">
                    <Button
                        @click="$router.push('/')"
                        label="Ga terug"
                        outlined
                        severity="secondary"
                    />
                    <Tag
                        severity="contrast"
                        :value="dateLabel"
                    />
                    <Tag
                        severity="secondary"
                        :value="event.data?.location || 'Locatie volgt'"
                    />
                </div>

                <div class="text-900 text-xl font-semibold line-height-3">
                    {{ event.data?.title }}
                </div>

                <p class="m-0 text-700 line-height-3">
                    {{ excerpt }}
                </p>

                <div
                    class="flex justify-content-between align-items-center pt-2"
                >
                    <small class="text-500">
                        {{ `${event.data?.max_attendees} plekken` }}
                    </small>
                    <Tag
                        v-if="event.data?.is_registered"
                        severity="success"
                        value="Je bent aangemeld"
                    />
                    <Button
                        v-else
                        @click="openRegisterDialog"
                        label="Aanmelden"
                        outlined
                        severity="secondary"
                    />
                </div>
            </div>
        </template>
    </Card>

    <EventsRegisterDialog
        v-if="event.data"
        v-model:visible="registerDialogVisible"
        :event="event.data"
        @registered="onRegistered"
    />
</template>

<script setup>
import {formatEventDate} from "~/utils/formatEventDate.js";

const notification = useNotification();
const route = useRoute();
const router = useRouter();
const slug = route.params.slug;
const event = reactive({
    data: null,
});
const loading = ref(false);

const imageUrl = computed(
    () => event.data?.image_url || 'https://placehold.co/960x640?text=Event'
);
const dateLabel = computed(() => formatEventDate(event.data?.start_date));
const excerpt = computed(() => {
    const description =
        event.data?.description || 'Geen beschrijving beschikbaar.';

    if (description.length <= 140) {
        return description;
    }

    return `${description.slice(0, 137)}...`;
});

onMounted(() => {
    getEvent();
})

const getEvent = () => {
    loading.value = true;

    new Event()
        .show(slug)
        .then(res => {
            event.data = res;
        })
        .catch((err) => {
            notification.error(err.response.data.message)
            router.push('/')
        })
        .finally(() => {
            loading.value = false;
        });
}

const registerDialogVisible = ref(false);

const openRegisterDialog = () => {
    registerDialogVisible.value = true;
}

const onRegistered = () => {
    if (event.data) {
        event.data.is_registered = true;
    }
}


useHead({
    title: computed(() => event.data?.title),
    meta: [
        { name: 'description', content: computed(() => event.data?.description), }
    ]
})
</script>
