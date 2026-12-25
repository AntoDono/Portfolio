<template>
    <div class="loader fixed inset-0 z-50 bg-primary text-white" ref="outer" role="status" aria-label="Loading">
        <div class="panel" ref="panel" aria-hidden="true">
            <canvas ref="canvas" class="latent"></canvas>
            <p class="readout">
                <span>{{ placed < tileCount ? `unscrambling ${String(placed).padStart(2, '0')}/${tileCount}` : 'done' }}</span>
                <span>{{ String(Math.round(progress)).padStart(3, '0') }}%</span>
            </p>
        </div>
    </div>
</template>


<script setup>

import { gsap } from "gsap"

const props = defineProps({
    percent: {
        default: 0,
        type: Number
    }
})

const emits = defineEmits(['loadingComplete'])

// The name is drawn once, cut into a grid of tiles and shuffled. As loading
// advances the tiles are swapped back home a few at a time until it reads clean.
const name = 'YOUWEI ZHEN'
const cols = 20
const rows = 4
const tileCount = cols * rows

const outer = ref(null)
const panel = ref(null)
const canvas = ref(null)
const progress = ref(0)

let context, source
let shuffled = [] // slot -> tile sitting in it at 0%
let swaps = [] // pairs of slots; each swap sends at least one tile home
const applied = computed(() => Math.min(swaps.length, Math.floor((progress.value / 100) * swaps.length + 0.001)))
const placed = ref(0)

const buildSource = () => {
    const scale = Math.min(window.devicePixelRatio || 1, 2)
    const width = Math.round(canvas.value.clientWidth * scale)
    const height = Math.round(canvas.value.clientHeight * scale)
    canvas.value.width = width
    canvas.value.height = height
    context = canvas.value.getContext('2d')

    source = document.createElement('canvas')
    source.width = width
    source.height = height
    const ctx = source.getContext('2d')
    ctx.fillStyle = 'white'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = `100px bbhs, Arial Black, sans-serif`
    const size = 100 * (width * 0.96) / ctx.measureText(name).width
    ctx.font = `${Math.min(size, height * 0.86)}px bbhs, Arial Black, sans-serif`
    ctx.fillText(name, width / 2, height / 2)
}

const shuffle = (list) => {
    for (let i = list.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [list[i], list[j]] = [list[j], list[i]]
    }
    return list
}

// Shuffle once, then plan the swaps that undo it, visiting slots in random order
// so the picture resolves all over rather than left to right.
const plan = () => {
    shuffled = shuffle([...Array(tileCount).keys()])
    swaps = []
    const board = [...shuffled]
    for (const slot of shuffle([...Array(tileCount).keys()])) {
        if (board[slot] === slot) continue
        const from = board.indexOf(slot)
        swaps.push([slot, from]);
        [board[slot], board[from]] = [board[from], board[slot]]
    }
}

// Tile edges are rounded from fractions so neighbours meet with no seams.
const edge = (index, count, length) => Math.round((index / count) * length)

const render = () => {
    if (!context) return
    const { width, height } = canvas.value
    const board = [...shuffled]
    for (let i = 0; i < applied.value; i++) {
        const [x, y] = swaps[i];
        [board[x], board[y]] = [board[y], board[x]]
    }

    context.clearRect(0, 0, width, height)
    let home = 0
    for (let slot = 0; slot < tileCount; slot++) {
        const tile = board[slot]
        const sx = edge(tile % cols, cols, width), sy = edge(Math.floor(tile / cols), rows, height)
        const sw = edge(tile % cols + 1, cols, width) - sx, sh = edge(Math.floor(tile / cols) + 1, rows, height) - sy
        const dx = edge(slot % cols, cols, width), dy = edge(Math.floor(slot / cols), rows, height)
        const dw = edge(slot % cols + 1, cols, width) - dx, dh = edge(Math.floor(slot / cols) + 1, rows, height) - dy

        if (tile === slot) home++
        // Tiles still out of place sit a little dimmer, so each one visibly locks in.
        context.globalAlpha = tile === slot ? 1 : 0.6
        context.drawImage(source, sx, sy, sw, sh, dx, dy, dw, dh)
    }
    context.globalAlpha = 1
    placed.value = home
}

watch(applied, render)

const counter = { value: 0 }
let finishing = false
let fallback

// The scene builds almost instantly, so the unscramble runs on its own short clock
// and the curtain lifts once both the bar and the scene are done.
const finish = () => {
    if (finishing) return
    finishing = true
    clearTimeout(fallback)

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    gsap.timeline({
        onComplete: () => {
            document.documentElement.style.overflow = "auto"
            emits('loadingComplete')
        }
    })
        .to(counter, {
            value: 100,
            duration: reduced ? 0 : 2.1,
            ease: "power1.inOut",
            onUpdate: () => { progress.value = counter.value }
        })
        .to(panel.value, { autoAlpha: 0, y: -16, duration: reduced ? 0 : 0.3, ease: "power2.in" }, "+=0.2")
        .to(outer.value, { yPercent: -100, duration: reduced ? 0 : 0.75, ease: "power3.inOut" })
        .set(outer.value, { autoAlpha: 0 })
}

watch(() => props.percent, (value) => {
    if (value >= 1) finish()
})

onMounted(() => {
    document.documentElement.style.overflow = "hidden"
    plan()
    buildSource()
    render()
    // The display font may land after first paint; redraw so the tiles aren't cut from the fallback face.
    document.fonts?.load('100px bbhs').then(() => { buildSource(); render() })
    if (props.percent >= 1) finish()
    // Never trap the visitor behind the curtain if the 3D scene fails to start.
    fallback = setTimeout(finish, 4000)
})

onBeforeUnmount(() => {
    clearTimeout(fallback)
    document.documentElement.style.overflow = "auto"
})

</script>

<style scoped>
.loader {
    display: grid;
    place-items: center;
}

.panel {
    width: min(86vw, 34rem);
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
}

.latent {
    display: block;
    width: 100%;
    aspect-ratio: 5 / 1;
}

.readout {
    display: flex;
    justify-content: space-between;
    gap: 2rem;
    margin-top: 1.25rem;
    font-size: 0.75rem;
    color: rgb(255 255 255 / 45%);
}
</style>
