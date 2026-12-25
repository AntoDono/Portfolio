<template>
    <nuxt-link :to="path" class="page-link font-montserrat" :class="{ back: !flip }">
        <span class="hint">{{ flip ? 'Next' : 'Back' }}</span>
        <span class="name font-uni">{{ text }}</span>
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M4 12h16m-6-6 6 6-6 6" />
        </svg>
    </nuxt-link>
</template>

<script>
export default {
    name: "navigatebutton",
    props: {
        path: {
            type: String,
            default: "/"
        },
        text: {
            type: String,
            default: "Default Placeholder"
        },
        // true points forward (next page), false points back
        flip: {
            type: Boolean,
            default: false
        }
    }
}
</script>

<style scoped>
.page-link {
    display: flex;
    align-items: center;
    gap: 1.25rem;
    width: 100%;
    padding: 1.75rem 0;
    color: white;
    border-top: 1px solid rgb(255 255 255 / 16%);
    transition: color 0.2s ease;
}

.hint {
    font-size: 0.8rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: rgb(255 255 255 / 45%);
}

.name {
    font-size: clamp(1.5rem, 3.5vw, 2.25rem);
    line-height: 1;
    text-transform: uppercase;
}

svg {
    margin-left: auto;
    transition: transform 0.25s ease;
}

.back svg {
    order: -1;
    margin-left: 0;
    transform: rotate(180deg);
}

.back .name {
    margin-left: auto;
    order: 2;
}

.page-link:hover {
    color: var(--hover_link);
}

.page-link:hover svg {
    transform: translateX(6px);
}

.back:hover svg {
    transform: rotate(180deg) translateX(6px);
}
</style>
