<template>
    <div class="w-full h-full flex justify-center items-center overflow-x-hidden" ref="canvas_parent">
        <canvas class="w-screen h-screen opacity-60" ref="canvas"></canvas>
    </div>
</template>

<script setup>

import gsap from "gsap"
import { ref, onMounted } from 'vue'
import * as THREE from 'three';
import { Line2 } from 'three/examples/jsm/lines/Line2.js';
import { LineMaterial } from 'three/examples/jsm/lines/LineMaterial.js';
import { LineGeometry } from 'three/examples/jsm/lines/LineGeometry.js';

const canvas = ref(null)
const canvas_parent = ref(null)
const emits = defineEmits(['percentage', 'ready'])
const size = {
    width: null,
    height: null
}
var scene, camera, renderer,particleSphere;
const animationTimeline = gsap.timeline()

const rendererReady = ref(false)
const sensitivity = 0.003

// Network shape: an outer shell of neurons wired to a smaller inner layer.
const total_nodes = 150
const inner_nodes = 40
const neighbours = 3 // synapses per neuron to its nearest neighbours

// Signal behaviour
const seedInterval = 240 // ms between spontaneous firings
const pulseSpeed = 0.024 // world units per ms, so long synapses take longer
const pulseTail = 0.45 // trailing length as a fraction of the synapse
const pulseThickness = 2
const maxPulses = 70
const maxHops = 4 // how far one firing can cascade
const cascadeChance = 0.6
const decayTime = 650 // ms for a fired neuron to cool down
const tapEffectDuration = 700
const tapEffectThickness = 1.5

const restColor = new THREE.Color('#1a8fc0')
const firedColor = new THREE.Color('#ffffff')
const scratchColor = new THREE.Color()

var nodes = [] // neuron positions
var adjacency = [] // neuron index -> connected neuron indices
var activation = null // per-neuron heat, 1 = just fired
var nodeColors = null
var pulses = []
var tapEffects = []
var lastSeedTime = 0
var lastFrameTime = 0

const render_loop = (time) => {
    const delta = Math.min(time - lastFrameTime, 100)
    lastFrameTime = time

    particleSphere.rotation.x = time / 5000;
    particleSphere.rotation.y = time / 5000;

    // A random neuron fires on its own and the signal spreads from there.
    if (nodes.length > 0 && time - lastSeedTime > seedInterval) {
        const from = Math.floor(Math.random() * nodes.length)
        const targets = adjacency[from]
        activate(from)
        firePulse(from, targets[Math.floor(Math.random() * targets.length)], time, 0)
        lastSeedTime = time
    }

    updatePulses(time)
    coolNodes(delta)
    updateTapEffects(time)

    renderer.render(scene, camera);
}

const activate = (index) => {
    activation[index] = 1
}

const coolNodes = (delta) => {
    let changed = false
    for (let i = 0; i < activation.length; i++) {
        if (activation[i] <= 0) continue
        activation[i] = Math.max(0, activation[i] - delta / decayTime)
        scratchColor.copy(restColor).lerp(firedColor, activation[i])
        nodeColors.setXYZ(i, scratchColor.r, scratchColor.g, scratchColor.b)
        changed = true
    }
    if (changed) nodeColors.needsUpdate = true
}

const firePulse = (from, to, currentTime, hops) => {
    if (pulses.length >= maxPulses) return

    const a = nodes[from]
    const b = nodes[to]
    const geometry = new LineGeometry()
    geometry.setPositions([a.x, a.y, a.z, a.x, a.y, a.z])

    const material = new LineMaterial({
        color: 0x7fe3ff,
        linewidth: pulseThickness,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        resolution: new THREE.Vector2(size.width, size.height)
    })
    const line = new Line2(geometry, material)
    particleSphere.add(line)

    pulses.push({
        line, geometry, a, b, from, to, hops,
        startTime: currentTime,
        duration: a.distanceTo(b) / pulseSpeed,
        arrived: false
    })
}

const updatePulses = (currentTime) => {
    for (let i = pulses.length - 1; i >= 0; i--) {
        const pulse = pulses[i]
        const progress = (currentTime - pulse.startTime) / pulse.duration
        const head = Math.min(progress, 1)
        const tail = Math.min(Math.max(progress - pulseTail, 0), 1)
        const { a, b } = pulse

        // A short bright segment that slides along the synapse.
        pulse.geometry.setPositions([
            a.x + (b.x - a.x) * tail, a.y + (b.y - a.y) * tail, a.z + (b.z - a.z) * tail,
            a.x + (b.x - a.x) * head, a.y + (b.y - a.y) * head, a.z + (b.z - a.z) * head
        ])

        if (progress >= 1 && !pulse.arrived) {
            pulse.arrived = true
            activate(pulse.to)
            spawnTapEffect(b, currentTime)

            // The receiving neuron may pass the signal on, never straight back.
            if (pulse.hops < maxHops && Math.random() < cascadeChance) {
                const next = adjacency[pulse.to].filter(index => index !== pulse.from)
                const branches = Math.random() < 0.3 ? 2 : 1
                for (let n = 0; n < branches && next.length > 0; n++) {
                    const pick = next.splice(Math.floor(Math.random() * next.length), 1)[0]
                    firePulse(pulse.to, pick, currentTime, pulse.hops + 1)
                }
            }
        }

        if (progress >= 1 + pulseTail) {
            particleSphere.remove(pulse.line)
            pulse.geometry.dispose()
            pulse.line.material.dispose()
            pulses.splice(i, 1)
        }
    }
}

const spawnTapEffect = (position, currentTime) => {
    // Ring that expands in the plane facing outward from the network's centre.
    const segments = 32
    const circleGeometry = new LineGeometry()
    const normal = new THREE.Vector3(position.x, position.y, position.z).normalize()
    const arbitrary = Math.abs(normal.x) > 0.1 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0)
    const tangent1 = new THREE.Vector3().crossVectors(normal, arbitrary).normalize()
    const tangent2 = new THREE.Vector3().crossVectors(normal, tangent1).normalize()
    const initialRadius = 0.5

    const effect = {
        geometry: circleGeometry,
        position,
        startTime: currentTime,
        initialRadius,
        maxRadius: initialRadius * 3,
        segments,
        tangent1,
        tangent2
    }
    circleGeometry.setPositions(ringPositions(effect, initialRadius))

    const circleMaterial = new LineMaterial({
        color: 0x7fe3ff,
        linewidth: tapEffectThickness,
        transparent: true,
        opacity: 0.9,
        depthWrite: false,
        resolution: new THREE.Vector2(size.width, size.height)
    })
    effect.circle = new Line2(circleGeometry, circleMaterial)
    particleSphere.add(effect.circle)
    tapEffects.push(effect)
}

const ringPositions = (effect, radius) => {
    const positions = []
    for (let j = 0; j <= effect.segments; j++) {
        const theta = (j / effect.segments) * Math.PI * 2
        const cos = Math.cos(theta)
        const sin = Math.sin(theta)
        positions.push(
            effect.position.x + (effect.tangent1.x * cos + effect.tangent2.x * sin) * radius,
            effect.position.y + (effect.tangent1.y * cos + effect.tangent2.y * sin) * radius,
            effect.position.z + (effect.tangent1.z * cos + effect.tangent2.z * sin) * radius
        )
    }
    return positions
}

const updateTapEffects = (currentTime) => {
    for (let i = tapEffects.length - 1; i >= 0; i--) {
        const effect = tapEffects[i]
        const progress = Math.min((currentTime - effect.startTime) / tapEffectDuration, 1)

        effect.geometry.setPositions(ringPositions(effect, effect.initialRadius + (effect.maxRadius - effect.initialRadius) * progress))
        effect.circle.material.opacity = 0.9 * (1 - progress)

        if (progress >= 1) {
            particleSphere.remove(effect.circle)
            effect.geometry.dispose()
            effect.circle.material.dispose()
            tapEffects.splice(i, 1)
        }
    }
}

// Evenly spread points on a shell (Fibonacci lattice) with a little jitter so it doesn't look machined.
const shell = (count, radius) => {
    const points = []
    const golden = Math.PI * (3 - Math.sqrt(5))
    for (let i = 0; i < count; i++) {
        const y = 1 - (i / (count - 1)) * 2
        const ring = Math.sqrt(1 - y * y)
        const theta = golden * i
        const point = new THREE.Vector3(Math.cos(theta) * ring, y, Math.sin(theta) * ring)
        point.x += THREE.MathUtils.randFloatSpread(0.12)
        point.y += THREE.MathUtils.randFloatSpread(0.12)
        point.z += THREE.MathUtils.randFloatSpread(0.12)
        points.push(point.normalize().multiplyScalar(radius))
    }
    return points
}

const nearest = (index, candidates, count) => candidates
    .filter(other => other !== index)
    .sort((x, y) => nodes[index].distanceToSquared(nodes[x]) - nodes[index].distanceToSquared(nodes[y]))
    .slice(0, count)

watch(rendererReady, (ready) => {
    if (ready) setInterval(talk_effect, 1000)
})

const talk_effect = ()=>{
    animationTimeline.to(camera.position, {
        z: camera.position.z * 17/18,
        duration: 1,
        delay: 0.5,
        ease: "power3.easeIn"
    }).to(camera.position, {
        z: camera.position.z * 18/17,
        duration: 1.5,
        ease: "power3.easeOut"
    })
}

const init = () => {

    // init
    size.height = canvas.value.offsetHeight
    size.width = canvas.value.offsetWidth

    camera = new THREE.PerspectiveCamera(70, size.width / size.height, 0.01, 10);
    camera.far = 1000
    camera.position.z = 25;
    camera.updateProjectionMatrix()

    scene = new THREE.Scene();

    renderer = new THREE.WebGLRenderer({ canvas: canvas.value, alpha: true });
    renderer.setClearColor(0x000000, 0); // Transparent background
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(size.width, size.height)

    // network

    var radius = Math.min(30, size.width / 4);
    const outer_nodes = total_nodes - inner_nodes

    nodes = [...shell(outer_nodes, radius), ...shell(inner_nodes, radius * 0.55)]
    nodes.forEach((_, i) => emits("percentage", { percent: (i + 1) / total_nodes }))

    // Wire each neuron to its nearest neighbours, and every inner neuron out to the shell.
    const all = nodes.map((_, i) => i)
    const outer = all.slice(0, outer_nodes)
    const edges = new Set()
    const connect = (x, y) => edges.add(x < y ? `${x}-${y}` : `${y}-${x}`)
    all.forEach(i => nearest(i, all, neighbours).forEach(j => connect(i, j)))
    all.slice(outer_nodes).forEach(i => nearest(i, outer, 1).forEach(j => connect(i, j)))

    adjacency = nodes.map(() => [])
    const synapseVertices = []
    for (const edge of edges) {
        const [x, y] = edge.split('-').map(Number)
        adjacency[x].push(y)
        adjacency[y].push(x)
        synapseVertices.push(nodes[x].x, nodes[x].y, nodes[x].z, nodes[y].x, nodes[y].y, nodes[y].z)
    }

    const synapseGeometry = new THREE.BufferGeometry()
    synapseGeometry.setAttribute('position', new THREE.Float32BufferAttribute(synapseVertices, 3))
    const synapses = new THREE.LineSegments(synapseGeometry, new THREE.LineBasicMaterial({
        color: '#2f7fc4',
        transparent: true,
        opacity: 0.28,
        depthWrite: false
    }))

    // Neurons, coloured per vertex so each one can light up when it fires.
    activation = new Float32Array(nodes.length)
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(nodes.flatMap(node => [node.x, node.y, node.z]), 3))
    nodeColors = new THREE.Float32BufferAttribute(nodes.flatMap(() => [restColor.r, restColor.g, restColor.b]), 3)
    geometry.setAttribute('color', nodeColors)

    const textureCanvas = document.createElement('canvas');
    textureCanvas.width = 32;
    textureCanvas.height = 32;
    const ctx = textureCanvas.getContext('2d');
    ctx.beginPath();
    ctx.arc(16, 16, 16, 0, Math.PI * 2);
    ctx.fillStyle = 'white';
    ctx.fill();
    const circleTexture = new THREE.CanvasTexture(textureCanvas);

    var particles = new THREE.Points(geometry, new THREE.PointsMaterial({
        size: 0.9,
        map: circleTexture,
        vertexColors: true,
        transparent: true,
        alphaTest: 0.5
    }))

    particleSphere = new THREE.Group()
    particleSphere.add(synapses)
    particleSphere.add(particles)
    scene.add(particleSphere)

    camera.lookAt(particleSphere.position)
    renderer.setAnimationLoop(render_loop);

    window.addEventListener('resize', () => {
        size.width = canvas.value.offsetWidth
        size.height = canvas.value.offsetHeight

        canvas.value.width = size.width
        canvas.value.height = size.height
        // Update camera
        camera.aspect = size.width / size.height
        camera.updateProjectionMatrix()
        // Update renderer
        renderer.setSize(size.width, size.height)
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
        
        // Update Line2 materials resolution
        pulses.forEach(pulse => {
            pulse.line.material.resolution.set(size.width, size.height)
        })
        tapEffects.forEach(effect => {
            effect.circle.material.resolution.set(size.width, size.height)
        })
    })

    window.addEventListener('mousemove', (event)=>{
        let x = -(event.clientX - window.innerWidth/2) * sensitivity
        let y = -(event.clientY - window.innerHeight/2) * sensitivity
        camera.position.x = x
        camera.position.y = y
    })

 
    rendererReady.value = true
    emits('ready')
}
onMounted(()=>{
    init()
})
 
</script>