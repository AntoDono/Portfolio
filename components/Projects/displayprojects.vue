<template>
    <div class="bg-primary flex flex-col items-center pt-28 pb-20">
        <glitch text="Featured Projects" size="clamp(2.25rem, 6.5vmin, 4.5rem)" class="mb-8" />
        <div class="flex flex-wrap justify-center gap-2 px-4 mb-5" role="group" aria-label="Filter projects">
            <button
                v-for="category in categories"
                :key="category"
                type="button"
                class="filter"
                :aria-pressed="selected === category"
                @click="selected = category"
            >
                {{ category }}
            </button>
        </div>
        <p class="sr-only" role="status">{{ filteredProjects.length }} projects</p>

        <div class="w-full flex flex-col gap-14 mt-8">
            <ProjectCard
                v-for="(project, index) in filteredProjects"
                :key="project.image"
                :title="project.title"
                :subtitle="project.subtitle"
                :image="project.image"
                :image_name="project.image_name"
                :description="project.description"
                :tags="project.tags"
                :link="project.link"
                :status="String(index + 1).padStart(2, '0')"
                :loading="index === 0 ? 'eager' : 'lazy'"
                :reverse="index % 2 === 0"
                @preview="gallery.open(index)"
            />
        </div>
        <ProjectGallery ref="gallery" :projects="filteredProjects" />
    </div>
</template>

<script setup>
import ProjectCard from './project-card.vue'
import ProjectGallery from './ProjectGallery.vue'
import { projects } from './projects'

const categories = ['All', 'AI/ML', 'Infrastructure', 'Web', 'Hackathons', 'Winners']
const selected = ref('All')
const gallery = ref(null)
const filteredProjects = computed(() => selected.value === 'All'
    ? projects
    : projects.filter(project => project.categories.includes(selected.value)))
</script>

<style scoped>
.filter {
    padding: 0.6rem 1rem;
    border-radius: 2px;
    border: 1px solid rgb(255 255 255 / 22%);
    color: rgb(255 255 255 / 80%);
    font: 600 0.875rem/1.5 Montserrat, sans-serif;
    transition: background-color 0.2s, border-color 0.2s, color 0.2s;
}

.filter:hover,
.filter[aria-pressed="true"] {
    border-color: var(--hover_link);
    color: var(--hover_link);
}

.filter[aria-pressed="true"] {
    background: rgb(22 170 255 / 14%);
}
</style>
