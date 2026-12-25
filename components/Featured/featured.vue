<template>
    <section class="bg-primary flex justify-center items-center pt-10 pb-10" aria-labelledby="featured-heading">
        <div class="w-full">
            <div class="w-[80vw] mx-auto pb-10">
                <h2 id="featured-heading" class="sr-only">Featured On</h2>
                <SectionHeader text="Featured on" accent="amber"/>
            </div>
            <div ref="container" class="carousel-container mx-6 min-[901px]:mx-[10vw]" role="region" aria-label="Featured achievements carousel">
                <div class="featured-carousel-wrapper translate-y-[100%] opacity-0" ref="appear">
                    <div class="featured-carousel">
                        <FeaturedCard 
                            title="1st Place Advanced AI & SWE Track @ yconic 2026" 
                            date="March 2026" 
                            imageSrc="/featured/yconic.jpeg"
                            description="My team and I built Clone.dna at the yconic New England Inter-Collegiate AI Hackathon in Providence, RI — winning 1st Place in the Advanced AI & SWE Track ($4,000 grand prize). Clone.dna mints portable .dna blocks from a developer's public GitHub: a QLoRA adapter trained on their real committed code, encoding their coding style, architectural instincts, and domain vocabulary. Hot-swappable adapters, a Bayesian PM orchestration layer, a reference-counted VRAM eviction engine, and a talent registry make it the first system to encode developer intelligence directly into model weights — not a prompt."
                            link="https://github.com/AntoDono/clone.dna"
                        />
                        <FeaturedCard 
                            title="1st Place @ Harvard HackRare 2026" 
                            date="March 2026" 
                            imageSrc="/featured/hackrare.jpeg"
                            description="My team built Knockout — a passive monitoring and pattern-learning platform for Triadin Knockout Syndrome (TKOS), one of the rarest inherited arrhythmia syndromes with only 21 known patients globally. We combined pharmacokinetic modeling, a 2.2MB on-device ResNet arrhythmia classifier using the Muon optimizer, and a Bayesian personalization loop to fill the ICD gap and give continuous physiologic awareness between quarterly cardiology visits. Won Grand Prize in the Symptom Management track ($2,000)."
                            link="https://devpost.com/software/knockout-x6vfnz"
                        />
                        <FeaturedCard 
                            title="1st Place @ HackMIT" 
                            date="September 2025" 
                            imageSrc="/featured/hackmit.jpeg"
                            description="My team and I built tempoRoll - an AI-powered music therapy system that uses real-time EEG monitoring to help people with mental health conditions like schizophrenia, bipolar disorder, and ADHD. Our hybrid adaptation combines a real-time, in-house trained-from-scratch classification model with Cerebras's lightning-fast inference to detect brainwave imbalances and generate personalized music therapy that guides brainwaves back to baseline."
                            link="https://www.linkedin.com/posts/youwei-zhen-a8b662213_just-won-1st-place-in-the-cerebras-sponsor-activity-7373426633367654400-NAPw?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAADYGMYsB79hwIxSdH0wKsVQ-TTrxjUW93nk"
                        />
                        <FeaturedCard 
                            title="2nd Place Overall @ Cornell BigRedHacks" 
                            date="September 2025" 
                            imageSrc="/featured/bigredhacks.jpeg"
                            description="My team and I built Duelingo - the world's first non-deterministic language learning game where AI generates every combination in real-time. When seventy-one percent of Americans regret losing their foreign language skills due to boring, predictable apps, we knew we had to reimagine language learning entirely."
                            link="https://www.linkedin.com/posts/youwei-zhen-a8b662213_just-won-2nd-place-overall-at-cornells-bigred-activity-7376007735848361984-ndJU?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAADYGMYsB79hwIxSdH0wKsVQ-TTrxjUW93nk"
                        />
                        <FeaturedCard 
                            title="1st Place @ Emergent AI Conference" 
                            date="May 2025" 
                            imageSrc="/featured/emergent.jpeg"
                            description="In just 2 hours, my team and I built an AI Mock interviewing tool for medical students studying for the OSCE Exam. Using realtime video and text generation, we created an interview environment where the student can diagnose symptoms of the AI patient and receive feedback."
                            link="https://www.linkedin.com/posts/youwei-zhen-a8b662213_just-won-2nd-place-overall-at-cornells-bigred-activity-7376007735848361984-ndJU?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAADYGMYsB79hwIxSdH0wKsVQ-TTrxjUW93nk"
                        />
                        <FeaturedCard 
                            title="4x Winner @ Hack Princeton" 
                            date="November 2025" 
                            imageSrc="/featured/pton.png"
                            description="We won 4 times at HackPrinceton 2025! My team built EdgeCart - a predictive waste intelligence system that prevents food waste by using AI to detect produce freshness and match expiring items with customers who want them. Won 1st Place Capital One, 1st Place Knot API, Y Combinator runner-up, and Best Use of Google Gemini API."
                            link="https://devpost.com/software/edgecart"
                        />
                        <FeaturedCard 
                            title="NASSP Leadership Magazine" 
                            date="December 2023" 
                            imageSrc="/featured/nassp.jpg"
                            description="As a high school senior, Zhen created Project SammyGPT, an AI service tailored to Staten Island Tech. Project SammyGPT contains an AI Generated Detection tool, and an AI Chatbot that could converse with parents in their native language and offer school information, complete with reference links from the school website. It's a significant step forward in integrating AI into the educational process."
                            link="https://www.nassp.org/publication/principal-leadership/volume-24-2023-2024/principal-leadership-december-2023/ahead-of-the-ai-curve/"
                        />
                        <!-- Duplicate for seamless loop -->
                        <FeaturedCard 
                            title="1st Place Advanced AI & SWE Track @ yconic 2026" 
                            date="March 2026" 
                            imageSrc="/featured/yconic.jpeg"
                            description="My team and I built Clone.dna at the yconic New England Inter-Collegiate AI Hackathon in Providence, RI — winning 1st Place in the Advanced AI & SWE Track ($4,000 grand prize). Clone.dna mints portable .dna blocks from a developer's public GitHub: a QLoRA adapter trained on their real committed code, encoding their coding style, architectural instincts, and domain vocabulary. Hot-swappable adapters, a Bayesian PM orchestration layer, a reference-counted VRAM eviction engine, and a talent registry make it the first system to encode developer intelligence directly into model weights — not a prompt."
                            link="https://github.com/AntoDono/clone.dna"
                        />
                        <FeaturedCard 
                            title="1st Place @ Harvard HackRare 2026" 
                            date="March 2026" 
                            imageSrc="/featured/hackrare.jpeg"
                            description="My team built Knockout — a passive monitoring and pattern-learning platform for Triadin Knockout Syndrome (TKOS), one of the rarest inherited arrhythmia syndromes with only 21 known patients globally. We combined pharmacokinetic modeling, a 2.2MB on-device ResNet arrhythmia classifier using the Muon optimizer, and a Bayesian personalization loop to fill the ICD gap and give continuous physiologic awareness between quarterly cardiology visits. Won Grand Prize in the Symptom Management track ($2,000)."
                            link="https://devpost.com/software/knockout-x6vfnz"
                        />
                        <FeaturedCard 
                            title="1st Place @ HackMIT" 
                            date="September 2025" 
                            imageSrc="/featured/hackmit.jpeg"
                            description="My team and I built tempoRoll - an AI-powered music therapy system that uses real-time EEG monitoring to help people with mental health conditions like schizophrenia, bipolar disorder, and ADHD. Our hybrid adaptation combines a real-time, in-house trained-from-scratch classification model with Cerebras's lightning-fast inference to detect brainwave imbalances and generate personalized music therapy that guides brainwaves back to baseline."
                            link="https://www.linkedin.com/posts/youwei-zhen-a8b662213_just-won-1st-place-in-the-cerebras-sponsor-activity-7373426633367654400-NAPw?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAADYGMYsB79hwIxSdH0wKsVQ-TTrxjUW93nk"
                        />
                        <FeaturedCard 
                            title="2nd Place Overall @ Cornell BigRedHacks" 
                            date="September 2025" 
                            imageSrc="/featured/bigredhacks.jpeg"
                            description="My team and I built Duelingo - the world's first non-deterministic language learning game where AI generates every combination in real-time. When seventy-one percent of Americans regret losing their foreign language skills due to boring, predictable apps, we knew we had to reimagine language learning entirely."
                            link="https://www.linkedin.com/posts/youwei-zhen-a8b662213_just-won-2nd-place-overall-at-cornells-bigred-activity-7376007735848361984-ndJU?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAADYGMYsB79hwIxSdH0wKsVQ-TTrxjUW93nk"
                        />
                        <FeaturedCard 
                            title="1st Place @ Emergent AI Conference" 
                            date="May 2025" 
                            imageSrc="/featured/emergent.jpeg"
                            description="In just 2 hours, my team and I built an AI Mock interviewing tool for medical students studying for the OSCE Exam. Using realtime video and text generation, we created an interview environment where the student can diagnose symptoms of the AI patient and receive feedback."
                            link="https://www.linkedin.com/posts/youwei-zhen-a8b662213_just-won-2nd-place-overall-at-cornells-bigred-activity-7376007735848361984-ndJU?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAADYGMYsB79hwIxSdH0wKsVQ-TTrxjUW93nk"
                        />
                        <FeaturedCard 
                            title="4x Winner @ Hack Princeton" 
                            date="November 2025" 
                            imageSrc="/featured/pton.png"
                            description="We won 4 times at HackPrinceton 2025! My team built EdgeCart - a predictive waste intelligence system that prevents food waste by using AI to detect produce freshness and match expiring items with customers who want them. Won 1st Place Capital One, 1st Place Knot API, Y Combinator runner-up, and Best Use of Google Gemini API."
                            link="https://devpost.com/software/edgecart"
                        />
                        <FeaturedCard 
                            title="NASSP Leadership Magazine" 
                            date="December 2023" 
                            imageSrc="/featured/nassp.jpg"
                            description="As a high school senior, Zhen created Project SammyGPT, an AI service tailored to Staten Island Tech. Project SammyGPT contains an AI Generated Detection tool, and an AI Chatbot that could converse with parents in their native language and offer school information, complete with reference links from the school website. It's a significant step forward in integrating AI into the educational process."
                            link="https://www.nassp.org/publication/principal-leadership/volume-24-2023-2024/principal-leadership-december-2023/ahead-of-the-ai-curve/"
                        />
                    </div>
                </div>
            </div>
        </div>
    </section>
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
    direction: {
        type: String,
        default: 'N'
    }
})

onMounted(()=>{
    gsap.to(
        appear.value,
        {
            scrollTrigger: {
                trigger: container.value,
                markers: false,
                start: "top center",
                end: "bottom center",
                toggleActions: "play none none none",
            },
            y: 0,
            x: 0,
            alpha: 1,
            duration: 0.7,
            ease: "power1.inOut"
        }
    )
})

</script>

<style scoped> 

.carousel-container {
    overflow-x: auto;
    overflow-y: hidden;
    padding: 2.5rem 0;
    scroll-behavior: smooth;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: thin;
    scrollbar-color: var(--hover_link) var(--secondary);
    cursor: grab;
}

.carousel-container:active {
    cursor: grabbing;
}

.carousel-container::-webkit-scrollbar {
    height: 8px;
}

.carousel-container::-webkit-scrollbar-track {
    background: var(--secondary);
    border-radius: 2px;
}

.carousel-container::-webkit-scrollbar-thumb {
    background: var(--hover_link);
    border-radius: 2px;
}

.carousel-container::-webkit-scrollbar-thumb:hover {
    background: rgba(0, 187, 255, 0.8);
}

.featured-carousel-wrapper {
    width: 100%;
}

.featured-carousel {
    display: flex;
    gap: 2rem;
    animation: scroll 20s linear infinite;
    width: max-content;
}

.featured-carousel:hover {
    animation-play-state: paused;
}

.carousel-container:hover .featured-carousel {
    animation-play-state: paused;
}

@keyframes scroll {
    0% {
        transform: translateX(0);
    }
    100% {
        transform: translateX(calc(-50%));
    }
}

@media (max-width: 768px) {
    .carousel-container {
        padding: 2rem 0;
    }
    
    .featured-carousel {
        gap: 1.25rem;
        animation: scroll 10s linear infinite;
    }
}

</style>