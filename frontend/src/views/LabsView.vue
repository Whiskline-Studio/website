<script setup lang="ts">
import { ref } from 'vue';
import { useTranslations } from '../composables/useTranslations';
import { useSeo } from '../composables/useSeo';
import { experiments } from '../data/experiments';
import GlowBackground from '../components/anims/GlowBackground.vue';
import ExperimentCard from '../components/ExperimentCard.vue';

const { t, currentLocale } = useTranslations();
const experimentList = ref(experiments);
useSeo({ title: () => t('labsPage.title'), description: () => t('seo.labs.description'), breadcrumb: () => [{ name: t('labsPage.title') }] });
</script>

<template>
    <div class="page-enter relative">
        <GlowBackground class="fixed" style="position:fixed" />
        <div class="relative py-24 px-6 text-white overflow-hidden pt-32">

            <section class="mb-20 relative max-w-6xl mx-auto">
                <div class="flex flex-wrap items-center gap-3 mb-8">
                    <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10">
                        <span class="w-1.5 h-1.5 rounded-full bg-accent shadow-[0_0_10px_rgb(var(--wl-accent-rgb))]"></span>
                        <span class="text-[11px] font-bold text-accent uppercase tracking-[0.25em]">{{ t('nav.labs') }}</span>
                    </div>
                    <div class="inline-flex items-center px-4 py-1.5 rounded-full bg-accent/10 border border-accent/25 text-[11px] font-bold uppercase tracking-[0.2em] text-accent">
                        {{ experimentList.length }} {{ t('labsPage.activeExperiments') }}
                    </div>
                </div>

                <h2 class="text-6xl md:text-8xl font-black uppercase italic tracking-tighter text-white leading-[0.9] mb-6">
                    {{ t('labsPage.title') }}<span class="text-accent">.</span>
                </h2>
                <p class="text-gray-300 text-lg md:text-xl max-w-2xl leading-relaxed">
                    {{ t('labsPage.subtitle') }}
                </p>
            </section>

            <div class="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                <ExperimentCard v-for="(exp, index) in experimentList" :key="exp.id" class="experiment-list-item"
                    :style="{ '--delay': `${index * 0.1}s` }" :experiment="exp" />
            </div>
        </div>
    </div>
</template>

<style scoped>
.page-enter {
    /* backwards: ao terminar não deixa `transform` na página (um ancestral com transform quebra o position:fixed do GlowBackground e cria uma camada do tamanho da página inteira) */
    animation: fade-in 0.8s cubic-bezier(0.16, 1, 0.3, 1) backwards;
}

@keyframes fade-in {
    from {
        opacity: 0;
        transform: translateY(40px) skewY(2deg);
    }

    to {
        opacity: 1;
        transform: translateY(0) skewY(0);
    }
}

.experiment-list-item {
    opacity: 0;
    animation: card-in 0.8s var(--delay) cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes card-in {
    from {
        opacity: 0;
        transform: translateY(30px) scale(0.95);
    }

    to {
        opacity: 1;
        transform: translateY(0) scale(1);
    }
}
</style>