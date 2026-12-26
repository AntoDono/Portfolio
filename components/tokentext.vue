<template>
    <span class="token-text">
        <span class="sr-only">{{ text }}</span>
        <span class="line" aria-hidden="true"><span v-for="(token, index) in tokens" :key="index" class="token"><template v-if="index < decoded">{{ token }}</template><template v-else>{{ leadingSpace(token) }}<span class="id">{{ ids[index] }}</span></template></span></span>
    </span>
</template>

<script setup>
// Text that arrives the way a language model writes it: a row of scrambling
// token ids that decode into pieces of words, left to right.
const emits = defineEmits(['animationComplete'])

const props = defineProps({
    text: {
        type: String,
        required: true
    },
    // set true to start decoding
    animate: {
        type: Boolean,
        default: false
    },
    // ms to keep scrambling after `animate` turns true
    delay: {
        type: Number,
        default: 0
    },
    // ms between tokens resolving
    pace: {
        type: Number,
        default: 110
    }
})

// Words keep their leading space; longer words split in two like real sub-word tokens.
const tokens = computed(() => (props.text.match(/\s*\S+/g) ?? []).flatMap(word => {
    const body = word.trimStart()
    if (body.length <= 5) return [word]
    const cut = word.length - Math.floor(body.length / 2)
    return [word.slice(0, cut), word.slice(cut)]
}))

const leadingSpace = (token) => token.slice(0, token.length - token.trimStart().length)
const randomId = () => String(Math.floor(10000 + Math.random() * 90000))

const decoded = ref(0)
const ids = ref(tokens.value.map(() => '00000')) // fixed on the server, random once mounted
let flicker
let stepper
let started = false

const stop = () => {
    clearInterval(flicker)
    clearTimeout(stepper)
}

const start = () => {
    if (started) return
    started = true

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        decoded.value = tokens.value.length
        stop()
        emits('animationComplete')
        return
    }

    const step = () => {
        decoded.value++
        if (decoded.value >= tokens.value.length) {
            stop()
            emits('animationComplete')
        } else {
            stepper = setTimeout(step, props.pace)
        }
    }
    stepper = setTimeout(step, props.delay + props.pace)
}

onMounted(() => {
    ids.value = tokens.value.map(randomId)
    flicker = setInterval(() => { ids.value = tokens.value.map(randomId) }, 70)
    if (props.animate) start()
})

watch(() => props.animate, (value) => {
    if (value) start()
})

onUnmounted(stop)
</script>

<style scoped>
.line {
    white-space: pre-wrap;
}

.id {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 0.5em;
    font-weight: 400;
    letter-spacing: 0;
    vertical-align: middle;
    margin-inline: 0.18em; /* keeps the two halves of a split word from reading as one id */
    opacity: 0.55;
}

/* Ids run wider than the words they stand for; shrink them on phones so the row doesn't wrap. */
@media (max-width: 640px) {
    .id {
        font-size: max(0.4em, 10px); /* floor keeps the smaller lines legible */
        margin-inline: 0.12em;
    }
}
</style>
