<script setup>
import { formatEventDate } from '~/utils/formatEventDate.js';

const props = defineProps({
    event: {
        type: Object,
        required: true,
    },
});

const imageUrl = computed(
    () => props.event.image_url || 'https://placehold.co/960x640?text=Event'
);
const dateLabel = computed(() => formatEventDate(props.event.start_date));
const excerpt = computed(() => {
    const description =
        props.event.description || 'Geen beschrijving beschikbaar.';

    if (description.length <= 140) {
        return description;
    }

    return `${description.slice(0, 137)}...`;
});
</script>

<template>
    <Card class="h-full overflow-hidden border-1 surface-border shadow-1">
        <template #header>
            <img
                alt="event header"
                height="14rem"
                width="100%"
                :src="imageUrl"
            />
        </template>

        <template #content>
            <div class="flex flex-column gap-3">
                <div class="flex flex-wrap gap-2">
                    <Tag
                        severity="contrast"
                        :value="dateLabel"
                    />
                    <Tag
                        severity="secondary"
                        :value="event.location || 'Locatie volgt'"
                    />
                </div>

                <div class="text-900 text-xl font-semibold line-height-3">
                    {{ event.title }}
                </div>

                <p class="m-0 text-700 line-height-3">
                    {{ excerpt }}
                </p>

                <div
                    class="flex justify-content-between align-items-center pt-2"
                >
                    <small class="text-500">
                        {{ `${event.max_attendees} plekken` }}
                    </small>

                    <Button
                        @click="$router.push(`/events/${event.slug}`)"
                        label="Bekijk event"
                        outlined
                        severity="secondary"
                    />
                </div>
            </div>
        </template>
    </Card>
</template>
