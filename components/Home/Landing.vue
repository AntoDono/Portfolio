<template>
    <section class="relative flex flex-col justify-center items-center w-screen h-screen">
        <!-- 3D Background -->
        <ClientOnly>
            <ParticleSphere class="absolute inset-0 z-0" ref="particleSphereRef" @percentage="handlePercentage" />
        </ClientOnly>
        
        <!-- Content Layer -->
        <header class="absolute z-10 flex flex-col w-full">
            <div class="w-full flex justify-center">
                <h1 class="text-center px-4">
                    <tokentext text="Hello, I am Youwei" class="font-bbhs text-white text-4xl md:text-6xl" :animate="isDoneLoading" :delay="700"/>
                </h1>
            </div>
            <div class="w-full flex justify-center items-center flex-col gap-y-4">
                <div class="mt-4">
                    <tokentext text="APMA & CS" class="text-white font-fenix text-[5vmin] text-center sm:text-[3.5vmin]" :animate="isDoneLoading" :delay="1300"/>
                    <tokentext text=" @ Brown University" class="font-fenix text-yellow-400 text-[5vmin] sm:text-[3.5vmin] text-center" :animate="isDoneLoading" :delay="1800" @animation-complete="handleReady" />
                </div>
                <Popup :show="t0" direction="E">
                    <div class="experience flex flex-col items-center gap-1.5 text-center font-fenix max-w-[92vw]">
                        <a
                            class="text-[3.5vmin] sm:text-[3vmin] text-white/95 leading-snug hover:text-accent1 focus-visible:text-accent1 transition-colors"
                            href="mailto:youwei_zhen@brown.edu?subject=I%20have%20a%20side%20quest%20for%20you"
                            title="I have a side quest for you"
                        >Finding my next side quest 😋</a>
                        <p class="text-[3.2vmin] sm:text-[2.75vmin] text-white/70 leading-snug">
                            Prev @
                            <a
                                class="experience-link"
                                style="--brand: var(--accent-amber)"
                                href="https://www.amazon.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                            >Amazon</a>,
                            <a
                                class="experience-link"
                                style="--brand: var(--accent-blue)"
                                href="https://www.spacex.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                            >SpaceX</a>,
                            <a
                                class="experience-link"
                                style="--brand: var(--accent-teal)"
                                href="https://www.refine.dev/"
                                target="_blank"
                                rel="noopener noreferrer"
                            >Refine</a>
                        </p>
                    </div>
                </Popup>
            </div>
        </header>
        <div class="flex justify-center gap-x-7 absolute top-[60%] flex-wrap p-5 z-10 mt-8" role="list" aria-label="Key activities">
            <Popup :show="t1">
                <div role="listitem" class="text-white font-bogart text-[4vmin] sm:text-[3.5vmin]">AI-Maxxing</div>       
            </Popup>
            <Popup :show="t2">
                <div role="listitem" class="text-white font-bogart text-[4vmin] sm:text-[3.5vmin]">Creating</div>
            </Popup>
            <Popup :show="t3">
                <div role="listitem" class="text-white font-bogart text-[4vmin] sm:text-[3.5vmin]">Side Questing</div>
            </Popup>
        </div>
        <nav class="absolute w-full bottom-[10%] flex justify-center opacity-0 z-10" ref="ArrowRef" aria-label="Scroll to content">
            <div class="animate-bounce hover:cursor-pointer">
                <button @click="scroll" aria-label="Scroll down to view more content">
                    <img class="rotate-90 h-[10vmin]" src="~/assets/images/pageselect.png" alt="arrow pointing down"/>
                </button>
            </div>
        </nav>
    </section>
</template>

<script setup>
import gsap from "gsap"
import { ref } from 'vue'
import ParticleSphere from './ParticleSphere.vue'

const props = defineProps({
    isDoneLoading: {
        type: Boolean,
        default: false
    }
})

const emits = defineEmits(['percentage'])

const particleSphereRef = ref(null)
const t0 = ref(false)
const t1 = ref(false)
const t2 = ref(false)
const t3 = ref(false)
const ArrowRef = ref(null)

const handlePercentage = (data) => {
    emits('percentage', data)
}

const handleReady = async () => {
    // The ParticleSphere now handles its own talk effects
    t0.value = true
    await sleep(600)
    t1.value = true
    await sleep(600)
    t2.value = true
    await sleep(600)
    t3.value = true
    await sleep(600)

    gsap.to(ArrowRef.value, {
        duration: 1,
        alpha: 1,
        ease: "power1.easeOut"
    })
}

const scroll = () => {
    gsap.to(window, { duration: 0.15, ease: "power1.inOut", scrollTo: "#titles"})
}

const sleep = (milliseconds) => {
    return new Promise(resolve => setTimeout(resolve, milliseconds))
}
</script>

<style scoped>
.experience-link {
    color: white;
    text-decoration: underline;
    text-decoration-color: var(--brand);
    text-decoration-thickness: 0.08em;
    text-underline-offset: 0.22em;
    transition: color 0.2s ease;
}

.experience-link:hover,
.experience-link:focus-visible {
    color: var(--brand);
}
</style>
