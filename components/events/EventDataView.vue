<script setup>
import EventCard from '~/components/events/EventCard.vue';
import EventRow from '~/components/events/EventRow.vue';

defineProps({
    events: {
        type: Array,
        default: () => [],
    },
    loading: {
        type: Boolean,
        default: false,
    },
});

const layout = ref('grid');
const options = ref(['list', 'grid']);
</script>

<template>
    <div class="surface-section border-round-3xl p-3 md:p-4">
        <DataView
            data-key="id"
            :layout="layout"
            :value="events"
        >
            <template #header>
                <div
                    class="flex flex-column gap-3 md:flex-row md:justify-content-between md:align-items-center"
                >
                    <div class="flex flex-column gap-1">
                        <span class="text-900 text-2xl font-semibold">
                            Events
                        </span>
                        <span class="text-600">
                            {{
                                loading
                                    ? 'Events laden...'
                                    : `${events.length} events beschikbaar`
                            }}
                        </span>
                    </div>

                    <SelectButton
                        v-model="layout"
                        :allow-empty="false"
                        :options="options"
                    >
                        <template #option="{ option }">
                            <font-awesome
                                :icon="[
                                    'far',
                                    option === 'list' ? 'bars' : 'table',
                                ]"
                            />
                        </template>
                    </SelectButton>
                </div>
            </template>

            <template #list="{ items }">
                <div
                    v-if="loading"
                    class="flex flex-column gap-3"
                >
                    <Card
                        v-for="item in 4"
                        :key="`list-skeleton-${item}`"
                        class="overflow-hidden border-1 surface-border shadow-1"
                    >
                        <template #content>
                            <div class="flex flex-column gap-4 md:flex-row">
                                <div class="md:w-20rem">
                                    <Skeleton
                                        class="border-round-xl"
                                        height="12rem"
                                        width="100%"
                                    />
                                </div>

                                <div class="flex-1 flex flex-column gap-3">
                                    <div class="flex gap-2">
                                        <Skeleton
                                            class="border-round-2xl"
                                            height="2rem"
                                            width="8rem"
                                        />
                                        <Skeleton
                                            class="border-round-2xl"
                                            height="2rem"
                                            width="10rem"
                                        />
                                    </div>
                                    <Skeleton
                                        height="2rem"
                                        width="60%"
                                    />
                                    <Skeleton
                                        height="1rem"
                                        width="100%"
                                    />
                                    <Skeleton
                                        height="1rem"
                                        width="90%"
                                    />
                                    <Skeleton
                                        height="1rem"
                                        width="45%"
                                    />
                                </div>
                            </div>
                        </template>
                    </Card>
                </div>

                <div
                    v-else
                    class="flex flex-column gap-3"
                >
                    <EventRow
                        v-for="event in items"
                        :key="event.id"
                        :event="event"
                    />
                </div>
            </template>

            <template #grid="{ items }">
                <div
                    v-if="loading"
                    class="grid"
                >
                    <div
                        v-for="item in 6"
                        :key="`grid-skeleton-${item}`"
                        class="col-12 md:col-6 xl:col-4"
                    >
                        <Card
                            class="h-full overflow-hidden border-1 surface-border shadow-1"
                        >
                            <template #header>
                                <Skeleton
                                    height="14rem"
                                    width="100%"
                                />
                            </template>

                            <template #content>
                                <div class="flex flex-column gap-3">
                                    <div class="flex gap-2">
                                        <Skeleton
                                            class="border-round-2xl"
                                            height="2rem"
                                            width="7rem"
                                        />
                                        <Skeleton
                                            class="border-round-2xl"
                                            height="2rem"
                                            width="9rem"
                                        />
                                    </div>
                                    <Skeleton
                                        height="2rem"
                                        width="75%"
                                    />
                                    <Skeleton
                                        height="1rem"
                                        width="100%"
                                    />
                                    <Skeleton
                                        height="1rem"
                                        width="85%"
                                    />
                                    <Skeleton
                                        height="1rem"
                                        width="50%"
                                    />
                                </div>
                            </template>
                        </Card>
                    </div>
                </div>

                <div
                    v-else
                    class="grid"
                >
                    <div
                        v-for="event in items"
                        :key="event.id"
                        class="col-12 md:col-6 xl:col-4"
                    >
                        <EventCard :event="event" />
                    </div>
                </div>
            </template>

            <template #empty>
                <div
                    v-if="!loading"
                    class="surface-card border-1 surface-border border-round-2xl p-6 text-center"
                >
                    <div class="text-900 text-xl font-semibold mb-2">
                        Nog geen events gevonden
                    </div>
                    <p class="m-0 text-600 line-height-3">
                        Zodra er events beschikbaar zijn verschijnen ze hier
                        automatisch in list of grid view.
                    </p>
                </div>
            </template>
        </DataView>
    </div>
</template>
