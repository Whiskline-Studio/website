<script setup lang="ts">
import { ref, computed } from 'vue';
import { useTranslations } from "../composables/useTranslations";

const { t, currentLocale } = useTranslations();
import type { Experiment } from '../data/experiments';

const props = defineProps<{
    experiment: Experiment;
}>();

const hasMedia = computed(() => !!props.experiment.media && !/shutterstock/.test(props.experiment.media));
const cardRef = ref<HTMLElement | null>(null);

const handleMouseMove = (event: MouseEvent) => {
    if (!cardRef.value) return;
    const rect = cardRef.value.getBoundingClientRect();
    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;

    cardRef.value.style.setProperty('--x', `${mouseX}px`);
    cardRef.value.style.setProperty('--y', `${mouseY}px`);

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (mouseY - centerY) / centerY * -8;
    const rotateY = (mouseX - centerX) / centerX * 8;

    cardRef.value.style.transition = 'transform 0.1s ease-out';
    cardRef.value.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
};

const handleMouseLeave = () => {
    if (!cardRef.value) return;
    cardRef.value.style.transition = 'transform 0.4s ease-out';
    cardRef.value.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
};
</script>

<template>
    <div class="card-container h-full group" @mousemove="handleMouseMove" @mouseleave="handleMouseLeave">
        <div ref="cardRef" class="card-content relative overflow-hidden bg-white/[0.06]">
            <div
                class="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(circle_at_var(--x)_var(--y),rgb(var(--wl-accent-rgb)/0.15),transparent_80%)]">
            </div>

            <div class="relative rounded-2xl mb-6 overflow-hidden border border-white/10 shadow-2xl"
                style="transform: translateZ(40px)">
                <img v-if="hasMedia" v-img-skeleton :src="experiment.media"
                    class="w-full h-48 object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy" />
                <div v-else class="h-48 flex items-center justify-center bg-[radial-gradient(circle_at_50%_40%,rgb(var(--wl-accent-rgb)/0.28),#0d1b15_75%)]">
                    <img src="@/assets/brand/mark.svg" alt="" class="w-20 opacity-90" />
                </div>
                <div class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60"></div>
            </div>

            <div class="flex flex-col flex-grow text-left" style="transform: translateZ(60px)">
                <h3
                    class="text-xl font-black text-white mb-2 group-hover:text-accent transition-colors duration-300">
                    {{ currentLocale ? experiment[currentLocale].title : "" }}
                </h3>

                <p class="text-gray-400 text-sm mb-6 flex-grow leading-relaxed font-light">
                    {{ currentLocale ? experiment[currentLocale].description : "" }}
                </p>

                <div class="flex flex-wrap gap-2 mt-auto pt-4 border-t border-white/5">
                    <span v-for="tag in experiment.tags" :key="tag"
                        class="text-[10px] text-accent border border-accent/30 px-2.5 py-0.5 rounded-full font-semibold tracking-wide bg-accent/5">
                        {{ tag }}
                    </span>
                </div>

                <div v-if="experiment.link" class="mt-6" style="transform: translateZ(80px)">
                    <a :href="experiment.link" target="_blank" rel="noopener"
                        class="w-full text-center block px-6 py-3 rounded-full bg-white text-black font-bold uppercase text-[10px] tracking-[0.2em] transition-all duration-300 hover:bg-accent hover:text-white hover:shadow-[0_0_20px_rgb(var(--wl-accent-rgb)/0.4)]">
                        {{ currentLocale ? experiment[currentLocale].button : "" }}
                    </a>
                </div>
            </div>

            <div
                class="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_var(--x)_var(--y),rgb(var(--wl-accent-rgb)/0.1),transparent_80%)]">
            </div>
        </div>
    </div>
</template>

<style scoped>
.card-container {
    perspective: 1200px;
}

.card-content {
    --x: 50%;
    --y: 50%;
    border: 1px solid rgba(255, 255, 255, 0.10);
    border-radius: 1.75rem;
    padding: 1.75rem;
    height: 100%;
    display: flex;
    flex-direction: column;
    transform-style: preserve-3d;
    will-change: transform, border-color;
}

.card-container:hover .card-content {
    border-color: rgb(var(--wl-accent-rgb) / 0.4);
    box-shadow:
        0 20px 40px rgba(0, 0, 0, 0.4),
        inset 0 0 20px rgb(var(--wl-accent-rgb) / 0.05);
}
</style>