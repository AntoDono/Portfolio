<template>
    <div ref="timeline" class="timeline text-white">
        <span class="spine" aria-hidden="true"></span>
        <span class="spine fill" aria-hidden="true"></span>

        <ol>
            <li v-for="entry in entries" :key="entry.title" class="entry">
                <span class="node" aria-hidden="true"></span>

                <div class="when font-montserrat">
                    <p class="date">{{ entry.date }}</p>
                    <p v-if="entry.place" class="place">{{ entry.place }}</p>
                </div>

                <div class="what">
                    <h3 class="font-bogart">
                        <img v-if="entry.logo" :src="`/experience/${entry.logo}`" alt="" :class="{ plate: entry.plate }" />
                        {{ entry.title }}
                    </h3>
                    <p v-if="entry.role" class="role font-fenix">{{ entry.role }}</p>
                    <p class="story font-montserrat">{{ entry.story }}</p>
                </div>

            </li>
        </ol>
    </div>
</template>

<script setup>
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Oldest first: the spine fills in as you scroll forward through the years.
const entries = [
    {
        date: '2018',
        title: 'My first game',
        story: 'I learned to code on a TI-84 Plus calculator. The first thing I made was a text-based racing game.'
    },
    {
        date: '2020',
        title: 'A Discord economy',
        story: 'I built a Discord bot with its own financial system, right inside the chat.'
    },
    {
        date: 'High school',
        title: 'Staten Island Tech',
        story: 'I built SammyGPT to help classmates find answers on our school website. I also got into competitive programming and reached the USACO Platinum division.'
    },
    {
        date: 'Since 2024',
        place: 'Providence, RI',
        title: 'Brown University',
        story: 'I joined Brown’s Class of 2028 to study applied mathematics and computer science.'
    },
    {
        date: '2025 – 2026',
        title: '11 hackathon wins',
        story: 'At HackMIT, my team built tempoRoll, which adapts music therapy using live EEG data. At HackPrinceton, we won four awards for EdgeCart, a tool that helps grocers reduce food waste.'
    },
    {
        date: 'Mar 2025 – May 2026',
        place: 'Remote',
        title: 'Refine.dev',
        logo: 'refine.svg',
        role: 'Machine Learning Engineer',
        story: 'I indexed code across 150+ repositories with Pinecone and Redis. The system retrieved results in under 100 milliseconds and cut LLM token usage by 20%.'
    },
    {
        date: 'Jun – Sep 2026',
        place: 'Starbase, TX',
        title: 'SpaceX',
        logo: 'spacex.ico',
        role: 'Software Engineering Intern · Starship Design Software',
        story: 'I built a tool for marking up drawings and 3D models. In the first month, 165 engineers used it to submit over 4,000 pieces of design feedback.'
    },
    {
        date: 'Sep – Dec 2026',
        place: 'New York, NY',
        title: 'Amazon Web Services',
        logo: 'aws.svg',
        plate: true,
        role: 'Software Development Engineer Intern · AWS Glue Data Quality',
        story: 'I built a DuckDB extension in C++ to run data quality checks on one machine. Its query planner combines 33 rule types into one scan. I tested it on datasets up to 10 TB.'
    }
]

const timeline = ref(null)
let media

onMounted(() => {
    gsap.registerPlugin(ScrollTrigger)
    media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
        // The blue line tracks a fixed point in the viewport; nodes light as it passes them.
        const line = '58%'
        gsap.fromTo(timeline.value.querySelector('.fill'), { scaleY: 0 }, {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: { trigger: timeline.value, start: `top ${line}`, end: `bottom ${line}`, scrub: 0.3 }
        })

        for (const row of timeline.value.querySelectorAll('.entry')) {
            ScrollTrigger.create({
                trigger: row.querySelector('.node'),
                start: `center ${line}`,
                end: 'max',
                toggleClass: { targets: row, className: 'reached' }
            })
            gsap.from(row.querySelectorAll('.when, .what > *'), {
                y: 22, opacity: 0, stagger: 0.07, duration: 0.6, ease: 'power3.out',
                scrollTrigger: { trigger: row, start: 'top 84%', once: true }
            })
        }
    })
})

onBeforeUnmount(() => media?.revert())
</script>

<style scoped>
.timeline {
    --date: 10.5rem;
    --gap: clamp(1.25rem, 3vw, 3rem);
    --rail: 1.5rem;
    --node-top: 1.05rem;
    --spine-x: calc(var(--date) + var(--gap) + var(--rail) / 2);
    position: relative;
    width: min(80vw, 56rem);
    margin: 2.5rem auto 5rem;
}

.spine {
    position: absolute;
    top: var(--node-top);
    bottom: 0;
    left: calc(var(--spine-x) - 0.5px);
    width: 1px;
    background: rgb(255 255 255 / 24%);
}

.fill {
    left: calc(var(--spine-x) - 1px);
    width: 2px;
    background: var(--accent-teal);
    transform-origin: top;
    transform: scaleY(0);
}

.entry {
    position: relative;
    display: grid;
    grid-template-columns: var(--date) var(--rail) minmax(0, 1fr);
    column-gap: var(--gap);
    align-items: start;
    padding-bottom: 4.25rem;
}

/* Hide the spine below the final node so the line ends on a point. */
.entry:last-child {
    padding-bottom: 0;
}

.entry:last-child::after {
    content: '';
    position: absolute;
    top: var(--node-top);
    bottom: 0;
    left: calc(var(--spine-x) - 0.5rem);
    width: 1rem;
    background: #111;
    z-index: 1;
}

.node {
    grid-column: 2;
    grid-row: 1;
    position: relative;
    z-index: 2;
    justify-self: center;
    width: 0.7rem;
    height: 0.7rem;
    margin-top: calc(var(--node-top) - 0.35rem);
    border: 1px solid rgb(255 255 255 / 70%);
    border-radius: 50%;
    background: #111;
    transition: background-color 0.3s ease, border-color 0.3s ease, transform 0.3s ease;
}

.entry.reached .node {
    background: var(--accent-teal);
    border-color: var(--accent-teal);
    transform: scale(1.25);
}

.when {
    grid-column: 1;
    grid-row: 1;
    padding-top: 0.45rem;
    text-align: right;
    font-size: 0.88rem;
    line-height: 1.6;
    font-variant-numeric: tabular-nums;
}

.date {
    color: var(--accent-teal);
}

.place {
    color: rgb(255 255 255 / 48%);
}

.what {
    grid-column: 3;
    grid-row: 1;
}

h3 {
    display: flex;
    align-items: center;
    gap: 0.8rem;
    font-size: clamp(1.4rem, 2vw, 1.875rem);
    line-height: 1.15;
}

h3 img {
    flex: none;
    width: 1.4rem;
    height: 1.4rem;
    object-fit: contain;
    border-radius: 0.35rem;
}

h3 .plate {
    background: white;
    padding: 0.2rem;
}

.role {
    margin-top: 0.45rem;
    font-size: 1.12rem;
    line-height: 1.35;
    color: rgb(255 255 255 / 82%);
}

.story {
    margin-top: 0.9rem;
    max-width: 40rem;
    font-size: 0.94rem;
    line-height: 1.7;
    color: rgb(255 255 255 / 66%);
}

@media (max-width: 900px) {
    .timeline {
        --rail: 1rem;
        --gap: 1.25rem;
        --node-top: 0.55rem;
        --spine-x: calc(var(--rail) / 2);
        width: 86vw;
    }

    .entry {
        grid-template-columns: var(--rail) minmax(0, 1fr);
        row-gap: 0.7rem;
        padding-bottom: 3rem;
    }

    .node {
        grid-column: 1;
    }

    .when,
    .what {
        grid-column: 2;
        grid-row: auto;
    }

    .when {
        display: flex;
        flex-wrap: wrap;
        gap: 0 0.9rem;
        padding-top: 0;
        text-align: left;
        font-size: 0.8rem;
    }
}
</style>
