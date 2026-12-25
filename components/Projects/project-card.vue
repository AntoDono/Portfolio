<template>
    <div class="project-card w-full min-[1025px]:w-[80vw] mx-auto">
        <div class="project-content" :class="{ 'reverse': reverse }">
            <!-- Header Section -->
            <div class="project-header mobile-top">
                <p class="project-status">{{status}}</p>
                <h2 class="project-title">{{title}}</h2>
                <h3 class="project-subtitle" :class="{ award: isAward }">{{subtitle}}</h3>
            </div>

            <!-- Image Section -->
            <div class="project-image-section mobile-middle">
                <button
                    type="button"
                    class="project-image-wrapper"
                    :aria-busy="imageState === 'loading'"
                    :disabled="imageState !== 'ready'"
                    :aria-label="imageState === 'error' ? 'Preview unavailable' : `Expand ${title} preview`"
                    aria-haspopup="dialog"
                    @click="$emit('preview')"
                >
                    <span v-if="imageState === 'error'" class="text-white/60">Preview unavailable</span>
                    <img
                        v-else
                        ref="preview"
                        :src="`/projects/${image}`"
                        :loading="loading"
                        class="project-image"
                        :alt="image_name"
                        @load="imageState = 'ready'"
                        @error="imageState = 'error'"
                    >
                    <svg v-if="imageState === 'ready'" class="expand-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M4 10V4h6M14 4h6v6M20 14v6h-6M10 20H4v-6"/>
                    </svg>
                </button>
            </div>

            <!-- Description Section -->
            <div class="project-details mobile-bottom">
                <div class="project-description">
                    <p>{{description}}</p>
                </div>

                <div class="project-tags">
                    <span v-for="tag in tags" :key="tag" class="tag" :style="{ '--tag': tagColor(tag) }">
                        {{tag[0].toUpperCase() + tag.substring(1, tag.length)}}
                    </span>
                </div>

                <a :href="link" target="_blank" rel="noopener noreferrer" class="link-button">
                    View project
                    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M5 19 19 5M8 5h11v11"/>
                    </svg>
                </a>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: "project-card",
    emits: ['preview'],
    props: {
        image: {
            type: String,
            default: "Image Name"
        },
        loading: {
            type: String,
            default: "lazy"
        },
        image_name: {
            type: String,
            default: "Image Alt Name"
        },
        title: {
            type: String,
            default: "Title"
        },
        subtitle: {
            type: String,
            default: "Subtitle"
        },
        description: {
            type: String,
            default: "Description"
        },
        tags: {
            type: Array,
            default: () => ['Tags here']
        },
        status: {
            type: String,
            default: "Side Project"
        },
        link: {
            type: String,
            default: "/"
        },
        reverse: {
            type: Boolean,
            default: false
        }
    },
    data() {
        return { imageState: 'loading' }
    },
    mounted() {
        // Cached images can finish before Vue attaches the event handlers.
        const preview = this.$refs.preview
        if (preview.complete) {
            this.imageState = preview.naturalWidth ? 'ready' : 'error'
        }
    },
    computed: {
        // Subtitles that announce a win get the amber accent.
        isAward() {
            return /place|winner|prize|award/i.test(this.subtitle)
        }
    },
    methods: {
        // Same technology always gets the same colour, on every card.
        tagColor(tag) {
            const palette = ['blue', 'violet', 'teal', 'amber', 'pink', 'green']
            let hash = 0
            for (const char of tag.toLowerCase()) hash = (hash * 31 + char.charCodeAt(0)) >>> 0
            return `var(--accent-${palette[hash % palette.length]})`
        }
    }
}
</script>

<style scoped>
.project-card {
    padding: 0;
}

.project-content {
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-template-rows: auto auto;
    gap: 1.5rem 3.5rem;
    align-items: start;
    padding-top: 3rem;
    border-top: 1px solid rgb(255 255 255 / 16%);
}

/* Default layout: Image on left */
.project-header {
    grid-column: 2;
    grid-row: 1;
}

.project-image-section {
    grid-column: 1;
    grid-row: 1 / 3;
    width: 100%;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.project-details {
    grid-column: 2;
    grid-row: 2;
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    padding-top: 1.5rem;
    border-top: 1px solid rgb(255 255 255 / 14%);
}

/* Reversed layout: Image on right */
.project-content.reverse .project-header {
    grid-column: 1;
}

.project-content.reverse .project-image-section {
    grid-column: 2;
}

.project-content.reverse .project-details {
    grid-column: 1;
}

.project-image-wrapper {
    width: 100%;
    position: relative;
    display: grid;
    place-items: center;
    overflow: hidden;
    border-radius: 2px;
    aspect-ratio: 16 / 10;
    background: var(--secondary);
    border: 1px solid rgb(255 255 255 / 14%);
}

.project-image-wrapper[aria-busy="true"]::before {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(105deg, transparent 25%, rgb(255 255 255 / 9%), transparent 75%);
    animation: shimmer 1.6s ease-in-out infinite;
}

@keyframes shimmer {
    from { transform: translateX(-100%); }
    to { transform: translateX(100%); }
}

.project-image {
    position: absolute;
    color: transparent;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.4s ease;
    border-radius: 2px;
}

.project-image-wrapper:enabled {
    cursor: zoom-in;
}

.expand-icon {
    position: absolute;
    bottom: 0.75rem;
    right: 0.75rem;
    width: 2.25rem;
    padding: 0.5rem;
    color: white;
    background: rgb(10 10 10 / 80%);
    border-radius: 2px;
    border: 1px solid rgb(255 255 255 / 30%);
}

.project-image-wrapper:enabled:hover .project-image {
    transform: scale(1.02);
}

.project-header {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.project-status {
    color: var(--accent-blue);
    font: 600 0.8rem/1.5 Montserrat, sans-serif;
    font-variant-numeric: tabular-nums;
    letter-spacing: 0.08em;
}

.project-title {
    font-family: UniSans, sans-serif;
    font-size: clamp(1.6rem, 3vw, 2.1rem);
    color: white;
    font-weight: 700;
    line-height: 1.15;
}

.project-subtitle {
    color: rgb(255 255 255 / 82%);
    font-family: Fenix, serif;
    font-size: 1.08rem;
    line-height: 1.4;
}

.project-subtitle.award {
    color: var(--accent-amber);
}

.project-description p {
    max-width: 34rem;
    color: rgb(255 255 255 / 66%);
    font: 0.94rem/1.7 Montserrat, sans-serif;
}

.project-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
}

.tag {
    padding: 0.25rem 0.6rem;
    border-radius: 2px;
    font-size: 0.75rem;
    font-family: Montserrat, sans-serif;
    font-weight: 500;
    letter-spacing: 0.02em;
    color: var(--tag);
    border: 1px solid color-mix(in srgb, var(--tag) 45%, transparent);
    background: color-mix(in srgb, var(--tag) 8%, transparent);
    cursor: default;
}

.link-button {
    display: flex;
    align-items: center;
    align-self: flex-start;
    gap: 0.6rem;
    padding: 0.7rem 1.1rem;
    color: white;
    border: 1px solid rgb(255 255 255 / 40%);
    border-radius: 2px;
    font: 600 0.8rem/1 Montserrat, sans-serif;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    text-decoration: none;
    transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}

.link-button:hover {
    background: white;
    border-color: white;
    color: var(--primary);
}

.link-button svg {
    transition: transform 0.2s ease;
}

.link-button:hover svg {
    transform: translate(2px, -2px);
}

@media (max-width: 1024px) {
    .project-content,
    .project-content.reverse {
        display: flex;
        flex-direction: column;
        gap: 2rem;
    }

    .project-header,
    .project-image-section,
    .project-details,
    .project-content.reverse .project-header,
    .project-content.reverse .project-image-section,
    .project-content.reverse .project-details {
        grid-column: unset;
        grid-row: unset;
    }

    .mobile-top {
        order: 1;
    }

    .mobile-middle {
        order: 2;
    }

    .mobile-bottom {
        order: 3;
    }

    .project-card {
        padding: 0 1rem;
    }

    .project-content,
    .project-content.reverse {
        padding-top: 2.25rem;
    }
}

@media (max-width: 768px) {
    .project-title {
        font-size: 1.5rem;
    }

    .project-tags {
        gap: 0.4rem;
    }

    .tag {
        padding: 0.2rem 0.5rem;
        font-size: 0.7rem;
    }
    
    .link-button {
        padding: 0.75rem 1.25rem;
        font-size: 0.85rem;
    }
}
</style>

