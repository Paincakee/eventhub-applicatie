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

    if (description.length <= 220) {
        return description;
    }

    return `${description.slice(0, 217)}...`;
});
</script>

<template>
    <Card class="overflow-hidden border-1 surface-border shadow-1">
        <template #content>
            <div class="flex flex-column gap-4 md:flex-row">
                <div class="md:w-20rem">
                    <img
                        alt="event header"
                        class="w-full block border-round-xl"
                        :src="imageUrl"
                    />
                </div>

                <div class="flex-1 flex flex-column gap-3">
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

                    <div class="text-900 text-2xl font-semibold line-height-3">
                        {{ event.title }}
                    </div>

                    <p class="m-0 text-700 line-height-3">
                        {{ excerpt }}
                    </p>

                    <div
                        class="flex flex-column gap-3 pt-2 md:flex-row md:justify-content-between md:align-items-center"
                    >
                        <small class="text-500">
                            {{
                                event.max_attendees
                                    ? `${event.max_attendees} plekken beschikbaar`
                                    : 'Vrij toegankelijk event'
                            }}
                        </small>

                        <Button
                            label="Bekijk event"
                            outlined
                            severity="secondary"
                        />
                    </div>
                </div>
            </div>
        </template>
    </Card>
</template>
