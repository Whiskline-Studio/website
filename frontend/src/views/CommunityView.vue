<script setup lang="ts">
import { useTranslations } from '../composables/useTranslations';
import GlowBackground from '../components/anims/GlowBackground.vue';
import BaseCard from '../components/BaseCard.vue';

const { t } = useTranslations();
</script>

<template>
    <div class="page-enter relative">
        <GlowBackground class="fixed" style="position:fixed" />
        <div class="relative py-24 px-6 text-white overflow-hidden pt-32">

            <section class="mb-16 relative max-w-6xl mx-auto">
                <!-- barra de status -->
                <div class="inline-flex items-center gap-3 px-4 py-2 mb-8 rounded-2xl md:rounded-full bg-white/5 border border-white/10 backdrop-blur-md max-w-full">
                    <span class="status-dot w-1.5 h-1.5 rounded-full bg-[#43cb9c] shadow-[0_0_10px_#43cb9c] shrink-0"></span>
                    <span class="font-mono text-[10px] md:text-[11px] font-bold text-[#43cb9c] tracking-[0.15em] break-words">
                        {{ t('community.status') }}
                    </span>
                </div>

                <h1 class="text-5xl md:text-8xl font-black uppercase italic tracking-tighter text-white leading-[0.9] mb-6">
                    {{ t('community.title') }}<span class="text-[#43cb9c]">.</span>
                </h1>
                <p class="text-gray-300 text-lg md:text-xl max-w-2xl leading-relaxed">
                    {{ t('community.subtitle') }}
                </p>
            </section>

            <!-- hub -->
            <div class="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                <router-link to="/community/updates" class="hub-card block">
                    <BaseCard>
                        <div class="flex items-center justify-between mb-6">
                            <span class="font-mono text-xs text-[#43cb9c]/60">01</span>
                            <span class="px-3 py-1 rounded-full bg-[#43cb9c]/10 border border-[#43cb9c]/25 text-[10px] font-bold uppercase tracking-[0.2em] text-[#43cb9c]">
                                {{ t('community.soon') }}
                            </span>
                        </div>
                        <h2 class="text-3xl font-black uppercase italic tracking-tighter mb-3">
                            {{ t('community.updatesTitle') }}
                        </h2>
                        <p class="text-gray-300 leading-relaxed mb-6">{{ t('community.updatesDesc') }}</p>
                        <span class="text-xs font-black uppercase italic tracking-widest text-[#43cb9c]">
                            {{ t('community.open') }} →
                        </span>
                    </BaseCard>
                </router-link>
            </div>
        </div>
    </div>
</template>

<style scoped>
.page-enter {
    animation: fade-in 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes fade-in {
    from { opacity: 0; transform: translateY(40px) skewY(2deg); }
    to { opacity: 1; transform: translateY(0) skewY(0); }
}

.status-dot {
    animation: pulse-dot 2s ease-in-out infinite;
}

@keyframes pulse-dot {
    0%, 100% { opacity: 0.5; }
    50% { opacity: 1; }
}

@media (prefers-reduced-motion: reduce) {
    .page-enter,
    .status-dot {
        animation: none;
    }
}
</style>
