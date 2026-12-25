<template>
    <dialog
        ref="dialog"
        class="project-gallery"
        aria-label="Project previews"
        @click.self="dialog.close()"
        @close="index = null"
        @keydown.left.prevent="step(-1)"
        @keydown.right.prevent="step(1)"
    >
        <div v-if="project">
            <header class="flex items-center justify-between gap-3 p-3 sm:px-5">
                <h2 class="font-uni text-lg sm:text-2xl" aria-live="polite">{{ project.title }}</h2>
                <button type="button" class="control" aria-label="Close preview" autofocus @click="dialog.close()">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M6 18L18 6"/></svg>
                </button>
            </header>
            <div :key="project.image" class="viewport">
                <p v-if="failed" class="p-12 text-center">Preview unavailable</p>
                <button
                    v-else
                    type="button"
                    class="image"
                    :class="{ zoomed }"
                    :aria-label="zoomed ? 'Fit preview' : 'Zoom in'"
                    @click="zoomed = !zoomed"
                >
                    <img :src="`/projects/${project.image}`" :alt="project.image_name" @error="failed = true" />
                </button>
            </div>
            <footer class="flex items-center justify-center gap-5 p-3">
                <button type="button" class="control" aria-label="Previous project" @click="step(-1)">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>
                </button>
                <span class="font-montserrat text-sm tabular-nums">{{ index + 1 }} / {{ projects.length }}</span>
                <button type="button" class="control" aria-label="Next project" @click="step(1)">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>
                </button>
            </footer>
        </div>
    </dialog>
</template>

<script setup>
const props = defineProps({ projects: { type: Array, required: true } })
const dialog = ref(null)
const index = ref(null)
const project = computed(() => props.projects[index.value])
const zoomed = ref(false)
const failed = ref(false)

function select(next) {
    index.value = next
    zoomed.value = false
    failed.value = false
}

async function open(start) {
    select(start)
    await nextTick()
    dialog.value.showModal()
}

function step(delta) {
    const count = props.projects.length
    select((index.value + delta + count) % count)
}

defineExpose({ open })
</script>

<style scoped>
:global(html:has(.project-gallery[open])) {
    overflow: hidden !important;
}

.project-gallery {
    margin: auto;
    width: min(94vw, 90rem);
    max-height: 96dvh;
    background: var(--secondary);
    color: white;
    border: 1px solid rgb(255 255 255 / 15%);
    border-radius: 1rem;
    overscroll-behavior: contain;
}

.project-gallery::backdrop {
    background: rgb(0 0 0 / 85%);
}

.viewport {
    height: min(70dvh, 55vw, 54rem);
    overflow: auto;
    background: var(--primary);
}

.image {
    display: block;
    width: 100%;
    height: 100%;
    cursor: zoom-in;
}

.image img {
    width: 100%;
    height: 100%;
    object-fit: contain;
}

.zoomed {
    width: 200%;
    height: auto;
    cursor: zoom-out;
}

.zoomed img {
    height: auto;
}

.control {
    display: grid;
    flex-shrink: 0;
    place-items: center;
    width: 2.75rem;
    height: 2.75rem;
    border-radius: 50%;
    border: 1px solid rgb(255 255 255 / 25%);
}

.control:hover,
.control:focus-visible {
    color: var(--hover_link);
    border-color: currentColor;
}

.control svg {
    width: 1.25rem;
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
}
</style>
