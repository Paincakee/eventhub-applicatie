<script setup>
import Event from '~/models/Event.js';
import EventDataView from '~/components/events/EventDataView.vue';

const events = ref([]);
const loading = ref(false);

const loadEvents = () => {
    loading.value = true;

    new Event()
        .index()
        .then((result) => {
            events.value = Array.isArray(result?.data) ? result.data : [];
        })
        .catch((err) => {
            console.log(err);
        })
        .finally(() => {
            loading.value = false;
        });
};

onMounted(() => {
    loadEvents();
});
</script>

<template>
    <div class="p-3 md:p-5">
        <EventDataView
            :events="events"
            :loading="loading"
        />
    </div>
</template>
