<template>
    <div class="overflow-y-hidden" ref="container" role="heading" aria-level="2">
        <div class="section-title text-header-accent font-uni overflow-y-hidden" ref="appear" :style="{ '--accent': `var(--accent-${accent})` }">
            {{ text }}
        </div>
    </div>
</template>

<script setup>

import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import gsap from "gsap"

if (process.client) {
  gsap.registerPlugin(ScrollTrigger)
  gsap.registerPlugin(ScrollToPlugin)
}

const appear = ref(null)
const container = ref(null)

const props = defineProps({
    text: {
        type: String,
        default: "Section Text"
    },
    start: {
        type: String,
        default: 'top center'
    },
    direction: {
        type: String,
        default: 'N'
    },
    // blue | violet | teal | amber | pink | green
    accent: {
        type: String,
        default: 'blue'
    }
})

let media
onMounted(() => {
    media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from(appear.value, {
            scrollTrigger: {
                trigger: container.value,
                start: props.start,
                once: true
            },
            xPercent: props.direction === 'W' ? 100 : props.direction === 'E' ? -100 : 0,
            yPercent: props.direction === 'N' ? 100 : props.direction === 'S' ? -100 : 0,
            ease: 'power1.inOut'
        })
    })
})

onBeforeUnmount(() => media?.revert())
</script>


<style scoped>
.section-title {
    font-size: clamp(1.75rem, 4.5vmin, 2.75rem);
    line-height: 1.2;
    letter-spacing: 0.01em;
}

.text-header-accent {
    text-shadow: 0.04em 0.07em 0 var(--accent);
    text-transform: uppercase;
    position: relative;
    overflow: hidden;
}

/* .text-header-accent:after {
  content: "";
  position: absolute;
  bottom: 0;
  top: 0.75em;
  left: 30%;
  right: 0em;
  height: 1em;
  border-top: 1px solid white;
} */

.text-header-accent:after {
    content: '';
    display: inline-block;
    vertical-align: middle;
    width: 50px;
    height: 5px;
    margin-left: 2%;
    border-top: 1px solid #fff;
    /* border-bottom:1px solid #fff; */
}

.text-header-accent:after {
    width: 100%;
    margin-right: -100%;
}
</style>