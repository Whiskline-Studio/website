<script setup lang="ts">
import { ref } from 'vue';
import type { Project } from '../data/projects';
import { useTranslations } from "../composables/useTranslations";

const { t, currentLocale } = useTranslations();
defineProps<{ project: Project; index: number }>();

const cardRef = ref<HTMLElement | null>(null);
const spotlightStyle = ref({ opacity: 0, left: '0px', top: '0px' });

const handleMouseMove = (event: MouseEvent) => {
    if (!cardRef.value) return;
    const rect = cardRef.value.getBoundingClientRect();
    spotlightStyle.value = { opacity: 1, left: `${event.clientX - rect.left}px`, top: `${event.clientY - rect.top}px` };
};

const handleMouseLeave = () => {
    spotlightStyle.value.opacity = 0;
};
</script>

<template>
    <router-link :to="{ name: 'projectDetail', params: { id: project.id } }"
        class="card-container group h-full block relative" @mousemove="handleMouseMove" @mouseleave="handleMouseLeave">
        <div ref="cardRef"
            class="card-content bg-white/[0.06] border border-white/10 overflow-hidden shadow-2xl transition-[transform,border-color] duration-[var(--duration-fast)] ease-[var(--ease-smooth-out)] group-hover:-translate-y-0.5 group-hover:border-accent/40">

            <div class="pointer-events-none absolute -inset-px z-30 transition-opacity duration-300" :style="{
                background: `radial-gradient(400px circle at ${spotlightStyle.left} ${spotlightStyle.top}, rgb(var(--wl-accent-rgb)/0.1), transparent 80%)`,
                opacity: spotlightStyle.opacity
            }"></div>

            <div class="relative z-10 overflow-hidden rounded-xl mb-6 border border-white/5 bg-black shadow-2xl">
                <img v-if="project.image" v-img-skeleton :src="project.image" loading="lazy" decoding="async"
                    :alt="currentLocale ? project[currentLocale].title : 'Projeto Whiskline'" width="400" height="208"
                    class="w-full h-52 object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[0.3] group-hover:grayscale-0" />
                
                <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            </div>

            <div class="relative z-20 flex flex-col flex-grow">
                <h3
                    class="text-2xl font-black uppercase italic tracking-tighter text-white mb-2 group-hover:text-accent transition-colors leading-none">
                    {{ currentLocale ? project[currentLocale].title : '' }}
                </h3>

                <p class="text-gray-400 text-sm mb-6 flex-grow leading-relaxed font-light line-clamp-3">
                    {{ currentLocale ? project[currentLocale].shortDescription : '' }}
                </p>

                <div class="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
                    <span class="text-[11px] font-bold text-accent uppercase tracking-[0.2em]">{{ String(index + 1).padStart(2, '0') }}</span>

                    <div class="relative group/btn">
                        <div
                            class="absolute -inset-2 bg-accent/20 blur-xl opacity-0 group-hover/btn:opacity-100 transition-opacity duration-500">
                        </div>
                        <div
                            class="relative flex items-center gap-3 px-6 py-2 bg-white text-black font-black uppercase italic text-[10px] tracking-[0.2em] rounded-xl transition-all duration-300 group-hover/btn:bg-accent group-hover/btn:text-white ">
                            <span>{{ t('portfolio.seeDetails') }}</span>
                            <svg class="h-3 w-3 transition-transform group-hover/btn:translate-x-1" fill="none"
                                viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="4"
                                    d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>

            <div
                class="absolute bottom-0 left-0 h-[1px] bg-accent transition-all duration-700 w-0 group-hover:w-full opacity-50 shadow-[0_0_15px_rgb(var(--wl-accent-rgb))]">
            </div>
        </div>
    </router-link>
</template>

<style scoped>
.card-content {
    display: flex;
    flex-direction: column;
    padding: 2rem;
    border-radius: 1.5rem;
    height: 100%;
    will-change: transform;
}

.card-container::after {
    content: "";
    position: absolute;
    inset: 0;
    background: radial-gradient(circle at 50% 50%, rgb(var(--wl-accent-rgb) / 0.35), transparent 70%);
    opacity: 0;
    transition: opacity var(--duration-slow) var(--ease-smooth-out);
    z-index: -2;
    border-radius: 1.5rem;
}

.card-container:hover::after {
    opacity: 0.25;
}
</style>