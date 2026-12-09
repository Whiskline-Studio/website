<script setup lang="ts">
import { ref } from 'vue';
import { useHead } from '@vueuse/head';
import { useTranslations } from '../composables/useTranslations';
import { useCommunityManifest } from '../composables/useCommunityManifest';
import { useAnimateOnScroll } from '../composables/useAnimateOnScroll';
import GlowBackground from '../components/anims/GlowBackground.vue';
import DevLogCard from '../components/DevLogCard.vue';

const { t } = useTranslations();
const { logs, loading, error, reload } = useCommunityManifest();

useHead({ title: () => `${t('community.logs.title')} | Whiskline Community` });

// entrada suave só no cabeçalho e na lista (nada animado por item, para o feed longo rolar leve)
const headerRef = ref<HTMLElement | null>(null);
const listRef = ref<HTMLElement | null>(null);
const { isVisible: headerVisible } = useAnimateOnScroll(headerRef);
const { isVisible: listVisible } = useAnimateOnScroll(listRef);
</script>

<template>
    <div class="relative">
        <GlowBackground class="fixed" style="position:fixed" />
        <div class="relative py-24 px-6 text-white overflow-hidden pt-32">
            <div class="max-w-4xl mx-auto">
                <header ref="headerRef" class="mb-12 reveal" :class="{ shown: headerVisible }">
                    <router-link
                        to="/community"
                        class="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-[11px] font-black uppercase italic tracking-widest hover:bg-[#43cb9c] hover:text-black transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#43cb9c]"
                    >
                        <span aria-hidden="true">←</span>
                        {{ t('community.logs.back') }}
                    </router-link>

                    <h1 class="text-5xl md:text-7xl font-black uppercase italic tracking-tighter leading-[0.9] mb-5">
                        {{ t('community.logs.title') }}<span class="text-[#43cb9c]">.</span>
                    </h1>
                    <p class="text-gray-300 text-lg max-w-2xl leading-relaxed">{{ t('community.logs.subtitle') }}</p>
                </header>

                <!-- wrapper sempre presente: o observer de entrada precisa dele já montado (a lista só aparece após carregar) -->
                <div ref="listRef" class="reveal" :class="{ shown: listVisible }">
                <!-- carregando: esqueleto leve -->
                <div v-if="loading && !logs.length" class="space-y-6" role="status" aria-busy="true" :aria-label="t('community.logs.loading')">
                    <div v-for="n in 3" :key="n" class="h-44 rounded-2xl border border-white/10 bg-white/[0.03] animate-pulse"></div>
                </div>

                <!-- erro: tentar de novo -->
                <div v-else-if="error && !logs.length" role="alert" class="rounded-2xl border border-white/15 bg-white/[0.03] px-8 py-12 text-center">
                    <p class="text-gray-300 mb-6">{{ t('community.logs.error') }}</p>
                    <button
                        type="button"
                        class="px-5 py-2 rounded-xl border border-white/15 text-xs font-black uppercase italic tracking-widest hover:border-[#43cb9c]/50 hover:text-[#43cb9c] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#43cb9c]"
                        @click="reload()"
                    >
                        {{ t('community.logs.retry') }}
                    </button>
                </div>

                <!-- vazio -->
                <div v-else-if="!logs.length" class="rounded-2xl border border-dashed border-white/15 bg-white/[0.02] px-8 py-12 text-center text-gray-400">
                    {{ t('community.logs.empty') }}
                </div>

                <!-- feed -->
                <ul v-else class="space-y-6">
                    <li v-for="log in logs" :key="log.id" class="log-item">
                        <DevLogCard :log="log" />
                    </li>
                </ul>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
.reveal {
    opacity: 0;
    transform: translateY(24px);
    transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
}
.reveal.shown {
    opacity: 1;
    transform: none;
}

/* feed longo: o navegador pula o render dos itens fora da tela */
.log-item {
    content-visibility: auto;
    contain-intrinsic-size: auto 220px;
}

@media (prefers-reduced-motion: reduce) {
    .reveal {
        opacity: 1;
        transform: none;
        transition: none;
    }
}
</style>
