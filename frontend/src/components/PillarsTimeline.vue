<script setup lang="ts">
import { ref } from 'vue';
import { useTranslations } from '../composables/useTranslations';
import SectionKicker from './SectionKicker.vue';
import { useAnimateOnScroll } from '../composables/useAnimateOnScroll';

const { t } = useTranslations();
const pillarsRef = ref(null);
const { isVisible: arePillarsVisible } = useAnimateOnScroll(pillarsRef);
</script>

<template>
    <section ref="pillarsRef" class="mb-40">
                    <div class="mb-20 text-center">
                        <SectionKicker :index="5" class="justify-center" />
                        <h2 class="text-4xl md:text-7xl font-black uppercase italic tracking-tighter text-white">{{
                            t('aboutPage.pillarsTitle') }}</h2>
                    </div>

                    <div class="relative timeline-container max-w-3xl mx-auto">
                        <div class="timeline-line-bg"></div>
                        <div class="timeline-line-animated" :class="arePillarsVisible ? 'is-visible' : ''"></div>

                        <div class="timeline-item left" :class="arePillarsVisible ? 'is-visible' : ''">
                            <div class="timeline-icon">01</div>
                            <div class="timeline-content">
                                <h3 class="text-xl font-black uppercase italic text-accent mb-2">{{
                                    t('aboutPage.pillar1Title') }}</h3>
                                <p class="text-gray-400 font-light text-sm">{{ t('aboutPage.pillar1Text') }}</p>
                            </div>
                        </div>

                        <div class="timeline-item right" :class="arePillarsVisible ? 'is-visible' : ''">
                            <div class="timeline-icon">02</div>
                            <div class="timeline-content text-left">
                                <h3 class="text-xl font-black uppercase italic text-accent mb-2">{{
                                    t('aboutPage.pillar2Title') }}</h3>
                                <p class="text-gray-400 font-light text-sm">{{ t('aboutPage.pillar2Text') }}</p>
                            </div>
                        </div>

                        <div class="timeline-item left" :class="arePillarsVisible ? 'is-visible' : ''">
                            <div class="timeline-icon">03</div>
                            <div class="timeline-content">
                                <h3 class="text-xl font-black uppercase italic text-accent mb-2">{{
                                    t('aboutPage.pillar3Title') }}</h3>
                                <p class="text-gray-400 font-light text-sm">{{ t('aboutPage.pillar3Text') }}</p>
                            </div>
                        </div>
                    </div>
                </section>
</template>

<style scoped>
.timeline-container {
    position: relative;
    padding: 40px 0;
}

.timeline-line-bg {
    position: absolute;
    left: 50%;
    top: 0;
    bottom: 0;
    width: 2px;
    background: rgba(255, 255, 255, 0.05);
    transform: translateX(-50%);
}

.timeline-line-animated {
    position: absolute;
    left: 50%;
    top: 0;
    width: 2px;
    background: var(--wl-accent);
    transform: translateX(-50%);
    height: 0;
    transition: height 1.5s cubic-bezier(0.7, 0, 0.3, 1);
}

.timeline-line-animated.is-visible {
    height: 100%;
}

.timeline-item {
    position: relative;
    width: 50%;
    margin-bottom: 80px;
    opacity: 0;
    transform: translateY(40px);
    transition: all 0.8s ease-out;
}

.timeline-item.is-visible {
    opacity: 1;
    transform: translateY(0);
}

.timeline-item.left {
    left: 0;
    padding-right: 60px;
    text-align: right;
}

.timeline-item.right {
    left: 50%;
    padding-left: 60px;
    text-align: left;
}

.timeline-icon {
    position: absolute;
    top: 0;
    width: 40px;
    height: 40px;
    background: #050505;
    border: 2px solid var(--wl-accent);
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10;
    font-family: monospace;
    font-weight: bold;
    color: var(--wl-accent);
    box-shadow: 0 0 15px rgb(var(--wl-accent-rgb) / 0.3);
}

.timeline-item.left .timeline-icon {
    right: -20px;
}

.timeline-item.right .timeline-icon {
    left: -20px;
}

.timeline-content {
    padding: 30px;
    background: rgba(255, 255, 255, 0.02);
    border: 1px solid rgba(255, 255, 255, 0.05);
    border-radius: 1rem;
    transition: all 0.4s;
}

.timeline-item:hover .timeline-content {
    border-color: var(--wl-accent);
    background: rgb(var(--wl-accent-rgb) / 0.03);
    transform: scale(1.02);
}

@media (max-width: 768px) {

    .timeline-line-bg,
    .timeline-line-animated {
        left: 20px;
    }

    .timeline-item {
        width: 100%;
        padding-left: 50px;
        padding-right: 0;
        text-align: left;
    }

    .timeline-item.right {
        left: 0;
    }

    .timeline-icon {
        left: 0;
    }

    .timeline-item.left .timeline-icon {
        left: 0;
    }
}
</style>
