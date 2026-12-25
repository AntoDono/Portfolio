<template>
    <article class="featured-card" ref="container">
        <a :href="link" target="_blank" class="featured-card-link" rel="noopener noreferrer">
            <div class="featured-image-wrapper">
                <img :src="imageSrc" class="featured-image" :alt="title">
            </div>
            <div class="featured-content">
                <div class="featured-header">
                    <h3 class="featured-title">{{ title }}</h3>
                    <time class="featured-date" :datetime="date">{{ date }}</time>
                </div>
                <p class="featured-description">{{ description }}</p>
            </div>
        </a>
    </article>
</template>

<script setup>

const props = defineProps({
    imageSrc: {
        type: String
    },
    description: {
        type: String
    },
    date: {
        type: String
    },
    title: {
        type: String
    },
    link: {
        type: String
    }
})

</script>

<style scoped>
.featured-card {
    border: 1px solid rgb(255 255 255 / 14%);
    border-radius: 2px;
    overflow: hidden;
    transition: border-color 0.25s ease;
    min-width: 350px;
    max-width: 400px;
    height: 100%;
}

.featured-card-link {
    display: flex;
    flex-direction: column;
    height: 100%;
    text-decoration: none;
    cursor: pointer;
}

.featured-card:hover {
    border-color: rgb(255 255 255 / 45%);
}

.featured-image-wrapper {
    position: relative;
    width: 100%;
    aspect-ratio: 16 / 9;
    overflow: hidden;
    display: block;
}

.featured-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.4s ease;
}

.featured-card:hover .featured-image {
    transform: scale(1.02);
}

.featured-content {
    padding: 1.5rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    flex: 1;
}

.featured-header {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
}

.featured-title {
    font-family: UniSans, sans-serif;
    font-size: clamp(1.1rem, 2vw, 1.3rem);
    color: white;
    font-weight: 700;
    line-height: 1.2;
    min-height: 3.2rem;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
}

.featured-date {
    font-family: Montserrat, sans-serif;
    color: var(--accent-amber);
    font-size: 0.8rem;
    font-weight: 600;
    letter-spacing: 0.04em;
}

.featured-description {
    font-family: Montserrat, sans-serif;
    color: rgb(255 255 255 / 66%);
    font-size: 0.85rem;
    line-height: 1.65;
    display: -webkit-box;
    -webkit-line-clamp: 4;
    line-clamp: 4;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
    min-height: 5.6rem;
}

@media (max-width: 768px) {
    .featured-card {
        min-width: 300px;
        max-width: 350px;
    }

    .featured-content {
        padding: 1.25rem;
    }

    .featured-title {
        font-size: 1.15rem;
    }

    .featured-description {
        font-size: 0.85rem;
    }
}
</style>

