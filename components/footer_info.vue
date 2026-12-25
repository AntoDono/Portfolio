<template>
    <footer class="site-footer bg-primary z-20 relative overflow-x-hidden font-montserrat">
        <div class="w-[80vw] mx-auto">
            <div class="contact">
                <p class="label">Get in touch</p>
                <a href="mailto:youwei_zhen@brown.edu" class="email font-bogart">
                    youwei_zhen@brown.edu
                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                        <path d="M5 19 19 5M8 5h11v11" />
                    </svg>
                </a>
            </div>

            <div class="columns">
                <div>
                    <p class="name font-uni">Youwei Zhen</p>
                    <p class="muted">APMA &amp; CS @ Brown University</p>
                </div>

                <nav aria-label="Footer">
                    <p class="label">Site</p>
                    <ul>
                        <li><nuxt-link to="/">Home</nuxt-link></li>
                        <li><nuxt-link to="/#about">About</nuxt-link></li>
                        <li><nuxt-link to="/#experience">Timeline</nuxt-link></li>
                        <li><nuxt-link to="/projects">Projects</nuxt-link></li>
                        <li><a href="/resume.pdf" target="_blank">Resume</a></li>
                    </ul>
                </nav>

                <nav aria-label="Social media profiles">
                    <p class="label">Elsewhere</p>
                    <ul>
                        <li><a href="https://github.com/AntoDono" target="_blank" rel="noopener noreferrer">GitHub</a></li>
                        <li><a href="https://www.linkedin.com/in/youwei-zhen" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
                        <li><a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a></li>
                        <li><a href="https://twitter.com/anthony20151128" target="_blank" rel="noopener noreferrer">Twitter</a></li>
                    </ul>
                </nav>
            </div>

            <div class="legal">
                <a href="https://github.com/AntoDono/Portfolio" target="_blank" rel="noopener noreferrer">
                    Designed &amp; built by Youwei Zhen · MIT License
                </a>
                <button type="button" @click="toTop">
                    Back to top
                    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M12 20V4m-6 6 6-6 6 6" />
                    </svg>
                </button>
            </div>
        </div>
    </footer>
</template>

<script>
export default {
    name: "footer_info",
    mounted() {
        window.scrollTo(0, 0);
    },
    methods: {
        toTop() {
            window.scrollTo({ top: 0, behavior: 'smooth' })
        }
    }
}
</script>

<style scoped>
.site-footer {
    color: white;
    padding-bottom: 2rem;
}

.contact {
    padding: 4rem 0 3.5rem;
    border-top: 1px solid rgb(255 255 255 / 16%);
}

.contact .label {
    color: var(--accent-blue);
}

.label {
    margin-bottom: 1rem;
    font-size: 0.8rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: rgb(255 255 255 / 45%);
}

.email {
    display: inline-flex;
    align-items: center;
    gap: 0.4em;
    max-width: 100%;
    font-size: clamp(1.35rem, 4.6vw, 3.5rem);
    line-height: 1.1;
    overflow-wrap: anywhere;
    transition: color 0.2s ease;
}

.email svg {
    flex: none;
    width: 0.7em;
    height: 0.7em;
    transition: transform 0.25s ease;
}

.email:hover {
    color: var(--hover_link);
}

.email:hover svg {
    transform: translate(0.12em, -0.12em);
}

.columns {
    display: grid;
    grid-template-columns: minmax(0, 2fr) minmax(0, 1fr) minmax(0, 1fr);
    gap: 2.5rem;
    padding: 2.5rem 0 3rem;
    border-top: 1px solid rgb(255 255 255 / 16%);
}

.name {
    font-size: 1.5rem;
    line-height: 1.2;
    text-transform: uppercase;
}

.muted {
    margin-top: 0.5rem;
    font-size: 0.9rem;
    color: rgb(255 255 255 / 55%);
}

li {
    font-size: 0.94rem;
    line-height: 2.1;
}

li a,
.legal a,
.legal button {
    color: rgb(255 255 255 / 72%);
    transition: color 0.2s ease;
}

li a:hover,
.legal a:hover,
.legal button:hover {
    color: var(--hover_link);
}

.legal {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 0.75rem 2rem;
    padding-top: 1.5rem;
    border-top: 1px solid rgb(255 255 255 / 16%);
    font-size: 0.8rem;
}

.legal button {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    background: none;
}

@media (max-width: 800px) {
    .contact {
        padding: 3rem 0 2.5rem;
    }

    .columns {
        grid-template-columns: 1fr 1fr;
        gap: 2rem 1.5rem;
    }

    .columns > div {
        grid-column: 1 / -1;
    }
}
</style>
