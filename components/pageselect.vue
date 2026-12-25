<template>
    <div class="bg-primary z-30 relative pt-16">
        <div class="w-[80vw] mx-auto">
            <navigatebutton v-if="back" :flip="false" :text="'Main'" :path="pages[index - 1]" id="left"/>
            <navigatebutton v-if="forward" :flip="true" :text="'Projects'" :path="pages[index + 1]" id="right"/>
        </div>
    </div>
</template>

<script>

export default {
    name: "pageselect",
    props:{
        route: {
            default: "/",
            type: String
        }
    },
    data() {
        return {
            pages: [
                '/',
                '/projects'
            ],
            back: true,
            forward: true,
            index: 0
        }
    },
    methods: {
        init() {
            this.back = true
            this.forward = true
            this.index = 0
            
            this.index = this.pages.indexOf(window.location.pathname.toLocaleLowerCase())
            if (this.index == -1) {
                this.forward = false
                this.index = 0
            }
            else if (this.index == 0) this.back = false
            else if (this.index == this.pages.length - 1) this.forward = false
        }
    },
    watch: {
        route(to, from) {
            this.init()
        }
    },
    mounted() {
        this.init()
    }
}

</script>
