<template>
    <nav class="navbar" ref="menu-container">
        <div class="navbar-content">
            <!-- Logo/Name -->
            <nuxt-link to="/" class="navbar-logo">
                <span class="logo-text">YZ</span>
            </nuxt-link>
            
            <!-- Desktop Menu -->
            <div class="navbar-menu desktop-menu">
                <nuxt-link to="/" class="nav-link">Home</nuxt-link>
                <nuxt-link to="/#about" class="nav-link">About</nuxt-link>
                <nuxt-link to="/#experience" class="nav-link">Journey</nuxt-link>
                <nuxt-link to="/projects" class="nav-link">Projects</nuxt-link>
                <a href="/resume.pdf" target="_blank" class="nav-link">Resume</a>
                <a href="mailto:youwei_zhen@brown.edu" class="nav-link">Contact</a>
            </div>
            
            <!-- Mobile Hamburger -->
            <button
                class="hamburger"
                type="button"
                @click="toggle"
                :class="{ 'active': active }"
                :aria-expanded="active"
                aria-controls="mobile-menu"
                :aria-label="active ? 'Close menu' : 'Open menu'"
            >
                <span></span>
                <span></span>
            </button>
        </div>

        <!-- Mobile Menu -->
        <div id="mobile-menu" class="mobile-menu" :class="{ 'active': active }" :inert="active ? null : ''">
            <ol class="mobile-links">
                <li v-for="(link, index) in links" :key="link.label" :style="{ '--i': index, '--accent': `var(--accent-${link.accent})` }">
                    <a v-if="link.external" :href="link.to" :target="link.newTab ? '_blank' : null" class="mobile-nav-link" @click="close">
                        <span class="index">{{ String(index + 1).padStart(2, '0') }}</span>
                        <span class="label">{{ link.label }}</span>
                        <span class="arrow" aria-hidden="true">→</span>
                    </a>
                    <nuxt-link v-else :to="link.to" class="mobile-nav-link" @click="close">
                        <span class="index">{{ String(index + 1).padStart(2, '0') }}</span>
                        <span class="label">{{ link.label }}</span>
                        <span class="arrow" aria-hidden="true">→</span>
                    </nuxt-link>
                </li>
            </ol>
            <div class="mobile-foot">
                <a href="mailto:youwei_zhen@brown.edu" @click="close">youwei_zhen@brown.edu</a>
                <div class="mobile-social">
                    <a href="https://github.com/AntoDono" target="_blank" rel="noopener noreferrer">GitHub</a>
                    <a href="https://www.linkedin.com/in/youwei-zhen" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                </div>
            </div>
        </div>
    </nav>
</template>

<script>
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import gsap from "gsap"

if (process.client) {
  gsap.registerPlugin(ScrollTrigger)
  gsap.registerPlugin(ScrollToPlugin)
}

export default {
    name: "navbar",
    data(){
        return {
            prevScrollpos: 0,
            currentScrollPos: 0,
            active: false,
            links: [
                { label: 'Home', to: '/', accent: 'blue' },
                { label: 'About', to: '/#about', accent: 'violet' },
                { label: 'Journey', to: '/#experience', accent: 'teal' },
                { label: 'Projects', to: '/projects', accent: 'amber' },
                { label: 'Resume', to: '/resume.pdf', accent: 'pink', external: true, newTab: true },
                { label: 'Contact', to: 'mailto:youwei_zhen@brown.edu', accent: 'green', external: true },
            ],
        }
    },
    mounted(){
        this.prevScrollpos = window.pageYOffset;
        this.currentScrollPos = window.pageYOffset;
        window.onscroll = this.scroll
        window.addEventListener('keydown', this.onKey)
        window.addEventListener('resize', this.onResize)
    },
    watch: {
        active(open) {
            document.body.style.overflow = open ? 'hidden' : ''
        },
        // covers back/forward and anything else that navigates without a tap on a link
        '$route.fullPath'() {
            this.close()
        }
    },
    methods: {
        scroll(){
            this.currentScrollPos = window.pageYOffset;
            if (this.active || this.prevScrollpos > this.currentScrollPos) {
                this.$refs['menu-container'].style.top = "0";
            } else {
                this.$refs['menu-container'].style.top = "-80px";
            }
            this.prevScrollpos = this.currentScrollPos;
        },
        toggle(){
            this.active = !this.active
        },
        close(){
            this.active = false
        },
        onKey(event){
            if (event.key === 'Escape') this.close()
        },
        onResize(){
            if (window.innerWidth > 800) this.close()
        }
    },
    beforeUnmount() {
        window.removeEventListener('keydown', this.onKey)
        window.removeEventListener('resize', this.onResize)
        document.body.style.overflow = ''
    }
}

</script>

<style scoped>

.navbar {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 50;
    background: rgba(10, 10, 10, 0.95);
    backdrop-filter: blur(10px);
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    transition: top 0.3s ease;
}

.navbar-content {
    max-width: 1400px;
    margin: 0 auto;
    padding: 1rem 2rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.navbar-logo {
    text-decoration: none;
    display: flex;
    align-items: center;
}

.logo-text {
    font-family: bbhs, sans-serif;
    font-size: 2.5rem;
    font-weight: 700;
    color: white;
    letter-spacing: 0.05em;
    transition: color 0.3s ease;
}

.navbar-logo:hover .logo-text {
    color: var(--hover_link);
}

.desktop-menu {
    display: flex;
    gap: 2.5rem;
    align-items: center;
}

.nav-link {
    font-family: UniSans, sans-serif;
    font-size: 1rem;
    color: white;
    text-decoration: none;
    position: relative;
    transition: color 0.3s ease;
    font-weight: 600;
}

.nav-link::after {
    content: '';
    position: absolute;
    bottom: -4px;
    left: 0;
    width: 0;
    height: 2px;
    background: var(--hover_link);
    transition: width 0.3s ease;
}

.nav-link:hover {
    color: var(--hover_link);
}

.nav-link:hover::after {
    width: 100%;
}

.nav-link-contact::after {
    display: none;
}

.nav-link-contact:hover {
    background: white;
    color: var(--primary);
}

/* Hamburger: two bars that cross into an X */
.hamburger {
    display: none;
    position: relative;
    width: 44px;
    height: 44px;
    margin-right: -8px; /* optical: bars line up with the content edge, tap target stays 44px */
    background: transparent;
    border: none;
    cursor: pointer;
    padding: 0;
}

.hamburger span {
    position: absolute;
    left: 8px;
    right: 8px;
    top: 50%;
    height: 2px;
    margin-top: -1px;
    background: white;
    transition: transform 0.3s cubic-bezier(0.6, 0, 0.2, 1);
}

.hamburger span:nth-child(1) {
    transform: translateY(-4px);
}

.hamburger span:nth-child(2) {
    transform: translateY(4px);
}

.hamburger.active span:nth-child(1) {
    transform: rotate(45deg);
}

.hamburger.active span:nth-child(2) {
    transform: rotate(-45deg);
}

.hamburger:focus-visible {
    outline: 2px solid var(--accent-blue);
    outline-offset: 2px;
}

/* Mobile menu: a sheet that drops from under the bar, so the logo and close button stay put */
.mobile-menu {
    position: absolute;
    top: 100%;
    left: 0;
    width: 100%;
    height: calc(100vh - 100%);
    height: calc(100dvh - 100%);
    background: var(--primary);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 1.5rem 1.5rem 2rem;
    overflow-y: auto;
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.25s ease, visibility 0s linear 0.25s;
}

.mobile-menu.active {
    opacity: 1;
    visibility: visible;
    transition: opacity 0.25s ease;
}

.mobile-links {
    list-style: none;
    margin: 0;
    padding: 0;
}

.mobile-links li {
    border-bottom: 1px solid rgb(255 255 255 / 14%);
    opacity: 0;
    transform: translateY(0.75rem);
}

.mobile-menu.active .mobile-links li {
    opacity: 1;
    transform: none;
    transition: opacity 0.35s ease, transform 0.35s ease;
    transition-delay: calc(0.06s + var(--i) * 0.04s);
}

.mobile-nav-link {
    display: grid;
    grid-template-columns: 2.5rem 1fr auto;
    align-items: baseline;
    padding: 1.1rem 0;
    color: white;
    text-decoration: none;
}

.mobile-nav-link .index {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 0.75rem;
    color: var(--accent);
}

.mobile-nav-link .label {
    font-family: UniSans, sans-serif;
    font-weight: 600;
    font-size: 1.75rem;
    line-height: 1.1;
    text-transform: uppercase;
    transition: color 0.2s ease;
}

.mobile-nav-link .arrow {
    color: rgb(255 255 255 / 35%);
    transition: color 0.2s ease, transform 0.2s ease;
}

.mobile-nav-link:hover .label,
.mobile-nav-link:focus-visible .label,
.mobile-nav-link:active .label,
.mobile-nav-link.router-link-exact-active .label {
    color: var(--accent);
}

.mobile-nav-link:hover .arrow,
.mobile-nav-link:focus-visible .arrow,
.mobile-nav-link:active .arrow {
    color: var(--accent);
    transform: translateX(4px);
}

.mobile-nav-link:focus-visible {
    outline: none;
}

.mobile-foot {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 0.75rem 1.5rem;
    padding-top: 2rem;
    font-family: Montserrat, sans-serif;
    font-size: 0.8rem;
    color: rgb(255 255 255 / 60%);
}

.mobile-foot a {
    color: inherit;
    text-decoration: none;
}

.mobile-foot a:hover,
.mobile-foot a:focus-visible {
    color: white;
}

.mobile-social {
    display: flex;
    gap: 1.25rem;
}

@media (prefers-reduced-motion: reduce) {
    .hamburger span,
    .mobile-menu,
    .mobile-menu.active .mobile-links li {
        transition: none;
    }
}

@media (max-width: 800px) {
    .desktop-menu {
        display: none;
    }

    .hamburger {
        display: block;
    }
    
    .navbar-content {
        padding: 1rem 1.5rem;
    }
}

@media (max-width: 480px) {
    .logo-text {
        font-size: 2rem;
    }

    .mobile-nav-link .label {
        font-size: 1.5rem;
    }
}

</style>

