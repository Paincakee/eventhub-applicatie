<script setup lang="ts">
</script>
<template>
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

</template>
