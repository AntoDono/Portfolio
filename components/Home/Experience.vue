<template>
    <section id="experience" class="relative z-20 bg-primary pt-10 pb-20 overflow-x-hidden scroll-mt-20" aria-labelledby="timeline-heading">
        <div class="w-[80vw] mx-auto">
            <sectionHeader id="timeline-heading" text="Timeline" accent="teal" start="top 88%" />
        </div>
        <ExperienceTimeline />
        <div class="w-[80vw] mx-auto">
            <sectionHeader text="Background" accent="violet" start="top 88%" />
            <div class="flex flex-col min-[821px]:flex-row justify-between items-center">
                <journey />
                <ClientOnly>
                    <Skills />
                </ClientOnly>
            </div>
        </div>
    </section>
</template>

<script setup>
import ExperienceTimeline from './ExperienceTimeline.vue'
import journey from './journey.vue'
import Skills from './skills.vue'
</script>
